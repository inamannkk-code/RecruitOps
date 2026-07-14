import { NextResponse } from 'next/server';
import db from '@/lib/db';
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

  // Guard: canExportDatabase or Super Admin check
  const canView = hasPermission(user, 'canExportDatabase') || user.role === 'Super Admin';
  if (!canView) {
    return NextResponse.json({ error: 'Permission denied to view system audit logs.' }, { status: 403 });
  }

  try {
    const list = await db.auditLogs.find({});
    // Return logs sorted newest first
    const sorted = [...list].sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    return NextResponse.json({ logs: sorted });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
