import { NextResponse } from 'next/server';

// Backend URL
const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || 'https://inh9gcb9l8.execute-api.ap-south-1.amazonaws.com';

export async function POST(request) {
  try {
    const body = await request.json();
    
    // Proxy to backend chat endpoint
    const response = await fetch(`${BACKEND_URL}/api/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    
    const data = await response.json();
    return NextResponse.json(data, { status: response.status });
  } catch (error) {
    console.error('Chat proxy error:', error);
    return NextResponse.json({ 
      message: 'I\'m having a moment 😅 Please reach us directly on WhatsApp!'
    }, { status: 200 });
  }
}

export async function GET() {
  return NextResponse.json({ 
    status: 'ok', 
    message: 'Sienna Leily Chat API',
    version: '1.0.0'
  });
}
