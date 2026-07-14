import { NextResponse } from 'next/server';
import db from '@/lib/db';
import { mockAiParse, detectDuplicate, isOwnershipExpired } from '@/lib/parser';
import { logAction } from '@/lib/audit';
import { hasPermission } from '@/lib/permissions';

// Helper to mask sensitive identifiers (Data Privacy Safeguard Protocol)
function maskSensitiveData(candidate, isAdmin) {
  if (isAdmin) return candidate; // Admins see raw data
  
  const masked = { ...candidate };
  if (masked.aadhaar) {
    const clean = masked.aadhaar.replace(/[^0-9]/g, '');
    masked.aadhaar = clean.length >= 4 
      ? `LOJ-AADH-XXXX-XXXX-${clean.slice(-4)}` 
      : 'LOJ-AADH-XXXX-XXXX-REDACTED';
  }
  if (masked.pan) {
    const clean = masked.pan.replace(/[^A-Za-z0-9]/g, '').toUpperCase();
    masked.pan = clean.length >= 4 
      ? `LOJ-PAN-XXXX-XX-${clean.slice(-4)}` 
      : 'LOJ-PAN-XXXX-XX-REDACTED';
  }
  return masked;
}

// Helper to get active user
async function getActiveUser(request) {
  const userIdCookie = request.cookies.get('loj_user_id')?.value;
  let user = null;
  if (userIdCookie) {
    user = await db.users.findOne({ id: userIdCookie });
  }
  if (!user) {
    user = await db.users.findOne({ role: 'Super Admin' });
  }
  return user;
}

export async function GET(request) {
  await db.connectDb();
  const user = await getActiveUser(request);

  // Check if user has permission to view candidates or is Freelancer
  const canView = hasPermission(user, 'canViewCandidates') || user.role === 'Freelancer';
  if (!canView) {
    return NextResponse.json({ error: 'Permission denied to view candidates.' }, { status: 403 });
  }

  try {
    let list = await db.candidates.find({});
    
    // Filters based on Role
    if (user.role === 'Freelancer') {
      // Freelancer only sees their own submissions
      list = list.filter(c => c.recruiterId === user.id);
    } else if (user.role === 'HR Executive') {
      // HR Executive sees assigned candidates. For simulation, let's show all but simulate read-only access.
      // We keep standard view.
    }

    // Apply data privacy masking
    const isAdmin = user.role === 'Super Admin' || user.role === 'Admin';
    const maskedList = list.map(c => maskSensitiveData(c, isAdmin));

    return NextResponse.json({ candidates: maskedList });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function POST(request) {
  await db.connectDb();
  const user = await getActiveUser(request);

  // Permission: Freelancer can upload, internal Recruiters can upload.
  // Finance cannot upload.
  if (user.role === 'Finance') {
    return NextResponse.json({ error: 'Permission denied to submit candidates.' }, { status: 403 });
  }

  try {
    const body = await request.json();
    let candidateData = {};

    if (body.rawText) {
      // It is a resume upload - run mock AI parser
      candidateData = mockAiParse(body.rawText, body.fileName || 'resume.pdf');
      // Merge extra inputs if provided manually
      candidateData.pan = body.pan || 'ABCDE1234F';
      candidateData.aadhaar = body.aadhaar || '123456789012';
      candidateData.remarks = body.remarks || 'Uploaded via Resume Parser';
    } else {
      // Direct form input
      candidateData = {
        name: body.name,
        mobile: body.mobile,
        email: body.email,
        skills: Array.isArray(body.skills) ? body.skills : body.skills.split(',').map(s => s.trim()),
        experience: Number(body.experience),
        currentCompany: body.currentCompany,
        salary: Number(body.salary),
        noticePeriod: Number(body.noticePeriod),
        resumeHash: body.resumeHash || `hash-${body.email}-${body.mobile}`,
        linkedInUri: body.linkedInUri || `https://linkedin.com/in/${body.name.toLowerCase().replace(/\s+/g, '')}`,
        pan: body.pan,
        aadhaar: body.aadhaar,
        remarks: body.remarks || ''
      };
    }

    // Set recruiter ownership details
    candidateData.recruiterId = user.id;
    candidateData.recruiterName = user.name;
    candidateData.recruiterType = user.role === 'Freelancer' ? 'Freelancer' : 'Staff';
    candidateData.status = 'Submitted';
    candidateData.logs = [
      { from: '', to: 'Submitted', timestamp: new Date().toISOString(), user: user.name }
    ];

    // Smart Duplicate Detection
    const duplicate = await detectDuplicate(candidateData);
    if (duplicate) {
      // Check for 90 days active ownership expiry
      const expired = isOwnershipExpired(duplicate.record);
      
      // Admin override or owner re-submission after expiry allowed
      const isAdminOverride = (user.role === 'Super Admin' || user.role === 'Admin') && body.overrideDuplicate;
      
      if (expired) {
        // Ownership expired, candidate enters reusable pool - reset owner and allow submission
        candidateData.remarks = `${candidateData.remarks || ''} (Previous ownership by ${duplicate.record.recruiterName} expired after 90 days of inactivity.)`;
        
        // Archive/Delete old record or let new record be created. Let's delete the old record.
        await db.candidates.deleteOne({ id: duplicate.record.id });
        
        // Log previous owner expiration
        await logAction(request, user, 'OWNERSHIP_EXPIRED', `Ownership of candidate ${candidateData.name} expired from Recruiter ${duplicate.record.recruiterName}`);
      } else if (isAdminOverride) {
        // Admin manually overrides duplicate check
        candidateData.remarks = `${candidateData.remarks || ''} (Admin override of duplicate record: previous submitted by ${duplicate.record.recruiterName})`;
        await db.candidates.deleteOne({ id: duplicate.record.id });
        await logAction(request, user, 'ADMIN_OVERRIDE_DUPLICATE', `Admin override of duplicate candidate ${candidateData.name} (previously submitted by ${duplicate.record.recruiterName})`);
      } else {
        // Freeze submission
        return NextResponse.json({ 
          error: `Already submitted by Recruiter ${duplicate.record.recruiterName}. Submission locked.`,
          duplicateDetails: {
            field: duplicate.field,
            submittedBy: duplicate.record.recruiterName,
            submittedAt: duplicate.record.createdAt,
            expired: false
          }
        }, { status: 409 });
      }
    }

    // Create Candidate
    const newCandidate = await db.candidates.create(candidateData);
    
    // Log the write operation in Audit Logs
    await logAction(request, user, 'CREATE_CANDIDATE', `Submitted candidate ${newCandidate.name} (${newCandidate.email})`, null, newCandidate);

    return NextResponse.json({ success: true, candidate: maskSensitiveData(newCandidate, user.role === 'Super Admin' || user.role === 'Admin') });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function PUT(request) {
  await db.connectDb();
  const user = await getActiveUser(request);

  // Freelancer cannot edit candidates post-submission.
  if (user.role === 'Freelancer') {
    return NextResponse.json({ error: 'Freelancers cannot edit candidates post-submission.' }, { status: 403 });
  }

  // Update Status / Remarks
  if (!hasPermission(user, 'canUpdateStatus')) {
    return NextResponse.json({ error: 'Permission denied to update candidate status.' }, { status: 403 });
  }

  try {
    const { id, status, remarks, ...rest } = await request.json();
    const candidate = await db.candidates.findOne({ id });
    
    if (!candidate) {
      return NextResponse.json({ error: 'Candidate not found.' }, { status: 404 });
    }

    const oldCandidate = { ...candidate };
    const updatePayload = {};
    
    // Check if updating status
    if (status && status !== candidate.status) {
      updatePayload.status = status;
      updatePayload.$push = {
        logs: {
          from: candidate.status,
          to: status,
          timestamp: new Date().toISOString(),
          user: user.name
        }
      };
      
      // If candidate status is updated to "Selected" or "Joined", trigger commission/payment tasks if recruiter is Freelancer
      if (status === 'Selected' && candidate.recruiterType === 'Freelancer') {
        // Check if payout task already exists
        const existingPayout = await db.commissionPayouts.findOne({ candidateId: candidate.id });
        if (!existingPayout) {
          // Calculate payout
          let amount = 5000; // default IT
          // Map to config categories if we can identify it. Let's assume 5000 baseline, or IT Hiring.
          const config = await db.commissionConfigs.findOne({ category: 'IT Hiring' });
          if (config) amount = config.value;
          
          const tds = Math.round(amount * 0.1); // 10% TDS
          const gst = 0; // standard freelancer default
          
          await db.commissionPayouts.create({
            candidateId: candidate.id,
            candidateName: candidate.name,
            recruiterId: candidate.recruiterId,
            recruiterName: candidate.recruiterName,
            amount,
            tds,
            gst,
            netPayout: amount - tds,
            status: 'Pending Approval',
            utr: '',
            invoiceUrl: ''
          });

          // Create a verification task
          await db.tasks.create({
            title: `Approve Commission Payout for ${candidate.name}`,
            candidateId: candidate.id,
            candidateName: candidate.name,
            type: 'Collect Documents',
            assignedTo: 'Priya Iyer', // Finance
            status: 'Pending',
            dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString()
          });
        }
      }
    }

    if (remarks !== undefined) {
      updatePayload.remarks = remarks;
    }

    // Merge other editable fields if allowed (e.g. Admin editing details)
    if (user.role === 'Super Admin' || user.role === 'Admin') {
      Object.keys(rest).forEach(key => {
        updatePayload[key] = rest[key];
      });
    }

    await db.candidates.updateOne({ id }, updatePayload);
    const updatedCandidate = await db.candidates.findOne({ id });

    // Audit log
    await logAction(request, user, 'UPDATE_CANDIDATE', `Updated candidate ${candidate.name} status: ${candidate.status} -> ${status || candidate.status}`, oldCandidate, updatedCandidate);

    return NextResponse.json({ success: true, candidate: maskSensitiveData(updatedCandidate, user.role === 'Super Admin' || user.role === 'Admin') });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function DELETE(request) {
  await db.connectDb();
  const user = await getActiveUser(request);

  // canDeleteCandidate check
  if (!hasPermission(user, 'canDeleteCandidate')) {
    return NextResponse.json({ error: 'Permission denied to delete candidate.' }, { status: 403 });
  }

  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    
    const candidate = await db.candidates.findOne({ id });
    if (!candidate) {
      return NextResponse.json({ error: 'Candidate not found.' }, { status: 404 });
    }

    await db.candidates.deleteOne({ id });
    
    // Audit log
    await logAction(request, user, 'DELETE_CANDIDATE', `Deleted candidate ${candidate.name} (${candidate.email})`, candidate, null);

    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
