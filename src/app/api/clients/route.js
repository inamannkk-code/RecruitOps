import { NextResponse } from 'next/server';
import db from '@/lib/db';
import { logAction } from '@/lib/audit';
import { hasPermission } from '@/lib/permissions';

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

  // Freelancer cannot access company CRM
  if (user.role === 'Freelancer') {
    return NextResponse.json({ error: 'Freelancers cannot access company CRM records.' }, { status: 403 });
  }

  try {
    const list = await db.clients.find({});
    return NextResponse.json({ clients: list });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function POST(request) {
  await db.connectDb();
  const user = await getActiveUser(request);

  if (!hasPermission(user, 'canManageCompanies')) {
    return NextResponse.json({ error: 'Permission denied to create company profiles.' }, { status: 403 });
  }

  try {
    const body = await request.json();
    const newClient = await db.clients.create({
      name: body.name,
      contactPerson: body.contactPerson,
      email: body.email,
      phone: body.phone,
      invoiceBalance: Number(body.invoiceBalance || 0),
      agreementUrl: body.agreementUrl || '#',
      openingsCount: 0
    });

    await logAction(request, user, 'CREATE_CLIENT', `Created client profile ${newClient.name}`, null, newClient);
    return NextResponse.json({ success: true, client: newClient });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function PUT(request) {
  await db.connectDb();
  const user = await getActiveUser(request);

  if (!hasPermission(user, 'canManageCompanies')) {
    return NextResponse.json({ error: 'Permission denied to modify company profiles.' }, { status: 403 });
  }

  try {
    const body = await request.json();
    const { id, ...updateData } = body;
    
    const client = await db.clients.findOne({ id });
    if (!client) {
      return NextResponse.json({ error: 'Client not found.' }, { status: 404 });
    }

    await db.clients.updateOne({ id }, updateData);
    const updatedClient = await db.clients.findOne({ id });

    await logAction(request, user, 'UPDATE_CLIENT', `Updated client profile ${client.name}`, client, updatedClient);
    return NextResponse.json({ success: true, client: updatedClient });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function DELETE(request) {
  await db.connectDb();
  const user = await getActiveUser(request);

  if (user.role !== 'Super Admin') {
    return NextResponse.json({ error: 'Only Super Admin can delete company profiles.' }, { status: 403 });
  }

  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    const client = await db.clients.findOne({ id });
    if (!client) {
      return NextResponse.json({ error: 'Client not found.' }, { status: 404 });
    }

    await db.clients.deleteOne({ id });
    await logAction(request, user, 'DELETE_CLIENT', `Deleted client profile ${client.name}`, client, null);
    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
