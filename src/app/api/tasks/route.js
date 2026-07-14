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

  if (user.role === 'Freelancer') {
    // Freelancers only see tasks associated with their candidates
    try {
      const candidates = await db.candidates.find({ recruiterId: user.id });
      const candidateIds = candidates.map(c => c.id);
      const allTasks = await db.tasks.find({});
      const filteredTasks = allTasks.filter(t => candidateIds.includes(t.candidateId));
      return NextResponse.json({ tasks: filteredTasks });
    } catch (err) {
      return NextResponse.json({ error: err.message }, { status: 500 });
    }
  }

  try {
    const list = await db.tasks.find({});
    return NextResponse.json({ tasks: list });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function POST(request) {
  await db.connectDb();
  const user = await getActiveUser(request);

  if (user.role === 'Freelancer' || user.role === 'Finance') {
    return NextResponse.json({ error: 'Permission denied to create tasks.' }, { status: 403 });
  }

  try {
    const body = await request.json();
    const newTask = await db.tasks.create({
      title: body.title,
      candidateId: body.candidateId,
      candidateName: body.candidateName || 'Unknown Candidate',
      type: body.type, // Call Candidate, Verify Salary, Arrange Interview, Collect Documents, Follow-up, Client Reminder
      assignedTo: body.assignedTo || user.name,
      status: 'Pending',
      dueDate: body.dueDate || new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString()
    });

    await logAction(request, user, 'CREATE_TASK', `Created task: ${newTask.title} for ${newTask.candidateName}`, null, newTask);
    return NextResponse.json({ success: true, task: newTask });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function PUT(request) {
  await db.connectDb();
  const user = await getActiveUser(request);

  try {
    const { id, status } = await request.json();
    
    const task = await db.tasks.findOne({ id });
    if (!task) {
      return NextResponse.json({ error: 'Task not found.' }, { status: 404 });
    }

    const oldTask = { ...task };
    await db.tasks.updateOne({ id }, { status });
    const updatedTask = await db.tasks.findOne({ id });

    await logAction(request, user, 'UPDATE_TASK', `Updated task status: ${task.title} -> ${status}`, oldTask, updatedTask);
    return NextResponse.json({ success: true, task: updatedTask });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
