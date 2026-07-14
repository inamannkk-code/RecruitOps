import { NextResponse } from 'next/server';
import db from '@/lib/db';
import { logAction } from '@/lib/audit';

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

export async function GET() {
  await db.connectDb();
  try {
    const list = await db.users.find({});
    return NextResponse.json({ users: list });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function PUT(request) {
  await db.connectDb();
  const currentUser = await getActiveUser(request);

  // Check if current user is Admin / Super Admin
  if (currentUser.role !== 'Super Admin' && currentUser.role !== 'Admin') {
    return NextResponse.json({ error: 'Permission denied to edit staff profiles.' }, { status: 403 });
  }

  try {
    const body = await request.json();
    const { id, name, email, role, department, targets, permissions } = body;

    const targetUser = await db.users.findOne({ id });
    if (!targetUser) {
      return NextResponse.json({ error: 'User profile not found.' }, { status: 404 });
    }

    const oldUser = { ...targetUser };
    const updateData = {};

    if (name) updateData.name = name;
    if (email) updateData.email = email;
    if (role) updateData.role = role;
    if (department) updateData.department = department;
    if (targets) updateData.targets = { ...targetUser.targets, ...targets };
    if (permissions) updateData.permissions = { ...targetUser.permissions, ...permissions };

    await db.users.updateOne({ id }, updateData);
    const updatedUser = await db.users.findOne({ id });

    // Log the write operation in Audit Logs
    await logAction(request, currentUser, 'UPDATE_USER_PROFILE', `Updated staff profile & permissions for ${targetUser.name} (${targetUser.id})`, oldUser, updatedUser);

    return NextResponse.json({ success: true, user: updatedUser });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function POST(request) {
  await db.connectDb();
  const currentUser = await getActiveUser(request);

  if (currentUser.role !== 'Super Admin' && currentUser.role !== 'Admin') {
    return NextResponse.json({ error: 'Permission denied to provision staff.' }, { status: 403 });
  }

  try {
    const body = await request.json();
    
    // Auto-generate employee hex ID
    const count = (await db.users.find({})).length;
    const hex = (3659 + count).toString(16).toUpperCase().padStart(4, '0');
    const newId = `LOJ-STAF-2026-${hex}`;

    const newStaff = await db.users.create({
      id: newId,
      name: body.name,
      email: body.email,
      role: body.role || 'Recruiter (Internal Staff)',
      photo: body.photo || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=80&h=80&fit=crop&crop=face',
      department: body.department || 'Recruitment Operations',
      targets: body.targets || { hires: 10, calls: 500 },
      metrics: { placements: 0, callsMade: 0 },
      permissions: body.permissions || {
        canViewCandidates: true, canScheduleInterviews: false, canUpdateStatus: true, canDeleteCandidate: false,
        canDownloadResumes: false, canViewRevenue: false, canViewPayments: false, canConfigureCommissions: false,
        canExportDatabase: false, canManageCompanies: false, canManageStaff: false, canManageRecruiters: false,
        canManageFreelancers: false, canApproveResumeForwarding: false
      }
    });

    await logAction(request, currentUser, 'PROVISION_USER', `Provisioned new staff account ${newStaff.name} (${newStaff.id})`, null, newStaff);

    return NextResponse.json({ success: true, user: newStaff });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
