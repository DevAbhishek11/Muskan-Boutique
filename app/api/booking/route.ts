import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, phone, email, service, preferredDate, preferredTime, message, source } = body;

    // Here you would typically save to a database or send an email
    // For demo purposes, we'll just log the data
    console.log('Booking form submission:', {
      name,
      phone,
      email,
      service,
      preferredDate,
      preferredTime,
      message,
      source,
      timestamp: new Date().toISOString()
    });

    // You can integrate with services like:
    // - Supabase for database storage
    // - Google Calendar API for appointment scheduling
    // - Email/SMS notifications
    // - CRM systems

    return NextResponse.json(
      { success: true, message: 'Appointment booked successfully' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error processing booking:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to book appointment' },
      { status: 500 }
    );
  }
}