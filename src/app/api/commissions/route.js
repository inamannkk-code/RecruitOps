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

  const canView = hasPermission(user, 'canViewPayments') || hasPermission(user, 'canViewRevenue') || user.role === 'Freelancer';
  if (!canView) {
    return NextResponse.json({ error: 'Permission denied to view payment details.' }, { status: 403 });
  }

  try {
    let payouts = await db.commissionPayouts.find({});
    let configs = [];

    if (user.role === 'Freelancer') {
      // Freelancer sees only their payouts
      payouts = payouts.filter(p => p.recruiterId === user.id);
    } else {
      // Internal staff with permission can see configs
      configs = await db.commissionConfigs.find({});
    }

    return NextResponse.json({ payouts, configs });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function POST(request) {
  await db.connectDb();
  const user = await getActiveUser(request);

  try {
    const body = await request.json();

    // Case 1: Configure commission rules (Admin / Finance)
    if (body.action === 'configure') {
      if (!hasPermission(user, 'canConfigureCommissions')) {
        return NextResponse.json({ error: 'Permission denied to configure commission rules.' }, { status: 403 });
      }

      const { category, type, value } = body;
      const existing = await db.commissionConfigs.findOne({ category });
      
      let configResult;
      if (existing) {
        await db.commissionConfigs.updateOne({ category }, { type, value });
        configResult = await db.commissionConfigs.findOne({ category });
        await logAction(request, user, 'UPDATE_COMMISSION_CONFIG', `Updated commission rule for ${category}: ${type} ${value}`, existing, configResult);
      } else {
        configResult = await db.commissionConfigs.create({ category, type, value });
        await logAction(request, user, 'CREATE_COMMISSION_CONFIG', `Created commission rule for ${category}: ${type} ${value}`, null, configResult);
      }

      return NextResponse.json({ success: true, config: configResult });
    }

    // Case 2: Ingest invoice / submit payout (Freelancer)
    if (body.action === 'uploadInvoice') {
      const { payoutId, invoiceUrl } = body;
      const payout = await db.commissionPayouts.findOne({ id: payoutId });
      
      if (!payout) {
        return NextResponse.json({ error: 'Payout record not found.' }, { status: 404 });
      }

      // Check ownership
      if (user.role === 'Freelancer' && payout.recruiterId !== user.id) {
        return NextResponse.json({ error: 'Permission denied to edit this payout.' }, { status: 403 });
      }

      const oldPayout = { ...payout };
      await db.commissionPayouts.updateOne({ id: payoutId }, { invoiceUrl });
      const updatedPayout = await db.commissionPayouts.findOne({ id: payoutId });

      await logAction(request, user, 'UPLOAD_PAYOUT_INVOICE', `Uploaded invoice for candidate payout: ${payout.candidateName}`, oldPayout, updatedPayout);
      return NextResponse.json({ success: true, payout: updatedPayout });
    }

    return NextResponse.json({ error: 'Invalid action.' }, { status: 400 });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function PUT(request) {
  await db.connectDb();
  const user = await getActiveUser(request);

  // Updates payout status (Approval/Rejection flags, UTR updates)
  // Required: Finance role or Super Admin / Admin
  const canUpdate = user.role === 'Super Admin' || user.role === 'Admin' || user.role === 'Finance';
  if (!canUpdate) {
    return NextResponse.json({ error: 'Permission denied to process payouts.' }, { status: 403 });
  }

  try {
    const { id, status, utr } = await request.json();
    const payout = await db.commissionPayouts.findOne({ id });

    if (!payout) {
      return NextResponse.json({ error: 'Payout record not found.' }, { status: 404 });
    }

    const oldPayout = { ...payout };
    const updateData = {};

    if (status) updateData.status = status;
    if (utr !== undefined) updateData.utr = utr;

    await db.commissionPayouts.updateOne({ id }, updateData);
    const updatedPayout = await db.commissionPayouts.findOne({ id });

    // Audit log
    await logAction(request, user, 'UPDATE_PAYOUT_STATUS', `Updated payout for ${payout.candidateName} status: ${payout.status} -> ${status || payout.status}`, oldPayout, updatedPayout);

    // If status is Paid, auto-complete verification tasks
    if (status === 'Paid') {
      const task = await db.tasks.findOne({ candidateId: payout.candidateId, status: 'Pending' });
      if (task) {
        await db.tasks.updateOne({ id: task.id }, { status: 'Completed' });
      }
    }

    return NextResponse.json({ success: true, payout: updatedPayout });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
