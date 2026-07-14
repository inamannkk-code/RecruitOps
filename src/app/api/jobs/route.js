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

export async function GET(request) {
  await db.connectDb();
  const user = await getActiveUser(request);

  // Freelancers blocked from Job CRM
  if (user.role === 'Freelancer') {
    return NextResponse.json({ error: 'Freelancers cannot access job orders.' }, { status: 403 });
  }

  try {
    const list = await db.jobOrders.find({});
    return NextResponse.json({ jobOrders: list });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function POST(request) {
  await db.connectDb();
  const user = await getActiveUser(request);

  // Super Admin, Admin, and Team Leader can create jobs
  const canCreate = user.role === 'Super Admin' || user.role === 'Admin' || user.role === 'Team Leader';
  if (!canCreate) {
    return NextResponse.json({ error: 'Permission denied to create Job Orders.' }, { status: 403 });
  }

  try {
    const body = await request.json();
    
    // Find client to get clientName
    const client = await db.clients.findOne({ id: body.clientId });
    if (!client) {
      return NextResponse.json({ error: 'Client not found.' }, { status: 400 });
    }

    const newJob = await db.jobOrders.create({
      position: body.position,
      department: body.department,
      clientId: body.clientId,
      clientName: client.name,
      location: body.location,
      salaryBracket: body.salaryBracket,
      experienceRequired: body.experienceRequired,
      skillTags: Array.isArray(body.skillTags) ? body.skillTags : body.skillTags.split(',').map(s => s.trim()),
      totalOpenings: Number(body.totalOpenings || 1),
      priorityIndex: body.priorityIndex || 'Medium',
      hiringManager: body.hiringManager,
      assignedStaff: Array.isArray(body.assignedStaff) ? body.assignedStaff : [user.name],
      expiryDate: body.expiryDate || new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toISOString(),
      status: 'Active'
    });

    // Update openings count in client
    await db.clients.updateOne({ id: client.id }, {
      openingsCount: (client.openingsCount || 0) + 1
    });

    await logAction(request, user, 'CREATE_JOB_ORDER', `Created Job Order: ${newJob.position} at ${newJob.clientName}`, null, newJob);
    return NextResponse.json({ success: true, jobOrder: newJob });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function PUT(request) {
  await db.connectDb();
  const user = await getActiveUser(request);

  const canEdit = user.role !== 'Freelancer' && user.role !== 'HR Executive';
  if (!canEdit) {
    return NextResponse.json({ error: 'Permission denied to update Job Orders.' }, { status: 403 });
  }

  try {
    const body = await request.json();
    const { id, ...updateData } = body;

    const job = await db.jobOrders.findOne({ id });
    if (!job) {
      return NextResponse.json({ error: 'Job Order not found.' }, { status: 404 });
    }

    await db.jobOrders.updateOne({ id }, updateData);
    const updatedJob = await db.jobOrders.findOne({ id });

    await logAction(request, user, 'UPDATE_JOB_ORDER', `Updated Job Order: ${job.position}`, job, updatedJob);
    return NextResponse.json({ success: true, jobOrder: updatedJob });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function DELETE(request) {
  await db.connectDb();
  const user = await getActiveUser(request);

  if (user.role !== 'Super Admin' && user.role !== 'Admin') {
    return NextResponse.json({ error: 'Permission denied to delete Job Orders.' }, { status: 403 });
  }

  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    const job = await db.jobOrders.findOne({ id });
    if (!job) {
      return NextResponse.json({ error: 'Job Order not found.' }, { status: 404 });
    }

    await db.jobOrders.deleteOne({ id });
    
    // Decrement client openings count
    const client = await db.clients.findOne({ id: job.clientId });
    if (client) {
      await db.clients.updateOne({ id: client.id }, {
        openingsCount: Math.max(0, (client.openingsCount || 1) - 1)
      });
    }

    await logAction(request, user, 'DELETE_JOB_ORDER', `Deleted Job Order: ${job.position}`, job, null);
    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
