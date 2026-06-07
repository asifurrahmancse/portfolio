import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, message } = body;

    // Server-side validation
    if (!name || !email || !message) {
      return NextResponse.json(
        { ok: false, error: 'Name, email, and message are required.' },
        { status: 400 }
      );
    }

    if (!email.includes('@')) {
      return NextResponse.json(
        { ok: false, error: 'Invalid email address.' },
        { status: 400 }
      );
    }

    // In a production app, you might send an email using Resend/Nodemailer, 
    // or write to a database (MongoDB/PostgreSQL). 
    // For now, we will log it and return success to the user.
    console.log('Received contact message:', { name, email, message });

    return NextResponse.json(
      { ok: true, message: 'Message received successfully.' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Contact API Error:', error);
    return NextResponse.json(
      { ok: false, error: 'An unexpected error occurred.' },
      { status: 500 }
    );
  }
}
