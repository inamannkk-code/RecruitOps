import { NextResponse } from 'next/server';
import db from '@/lib/db';

export async function GET(request) {
  await db.connectDb();
  
  // Read loj_user_id cookie
  const userIdCookie = request.cookies.get('loj_user_id')?.value;
  
  if (!userIdCookie) {
    return NextResponse.json({ user: null });
  }

  const user = await db.users.findOne({ id: userIdCookie });
  return NextResponse.json({ user });
}

export async function POST(request) {
  await db.connectDb();
  
  try {
    const body = await request.json();
    const { action, userId } = body;

    // Handle database hydration trigger
    if (action === 'hydrate') {
      db.resetAndHydrate();
      return NextResponse.json({ success: true, message: 'Database successfully re-hydrated to 31 mock profiles.' });
    }

    // Handle logout action
    if (action === 'logout') {
      const response = NextResponse.json({ success: true, user: null });
      response.cookies.set('loj_user_id', '', { path: '/', maxAge: 0 });
      return response;
    }
    
    // Default: login action
    const user = await db.users.findOne({ id: userId });
    
    if (!user) {
      return NextResponse.json({ error: 'User profile not found.' }, { status: 404 });
    }
    
    const response = NextResponse.json({ success: true, user });
    
    // Set session cookie for 7 days
    response.cookies.set('loj_user_id', userId, {
      path: '/',
      maxAge: 7 * 24 * 60 * 60,
      httpOnly: false,
      sameSite: 'lax'
    });
    
    return response;
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
