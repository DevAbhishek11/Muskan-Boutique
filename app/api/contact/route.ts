import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, phone, email, message, source } = body;

    // Here you would typically save to a database or send an email
    // For demo purposes, we'll just log the data
    console.log('Contact form submission:', {
      name,
      phone,
      email,
      message,
      source,
      timestamp: new Date().toISOString()
    });

    // You can integrate with services like:
    // - Supabase for database storage
    // - Resend/SendGrid for email notifications
    // - Google Sheets API for simple storage
    // - Zapier webhooks for automation

    return NextResponse.json(
      { success: true, message: 'Contact form submitted successfully' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error processing contact form:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to submit contact form' },
      { status: 500 }
    );
  }
}