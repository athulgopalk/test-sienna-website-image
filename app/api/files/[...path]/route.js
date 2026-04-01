import { NextResponse } from 'next/server';

// Proxy files from Emergent Object Storage via backend
export async function GET(request, { params }) {
  try {
    // Handle both single path segment and multiple segments
    const pathSegments = await params.path;
    const storagePath = Array.isArray(pathSegments) ? pathSegments.join('/') : pathSegments;
    
    if (!storagePath) {
      return new NextResponse('Path is required', { status: 400 });
    }
    
    const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || 'https://inh9gcb9l8.execute-api.ap-south-1.amazonaws.com';
    const fileUrl = `${backendUrl}/api/files/${storagePath}`;
    
    const response = await fetch(fileUrl);
    
    if (!response.ok) {
      return new NextResponse('File not found', { status: 404 });
    }
    
    const fileBuffer = await response.arrayBuffer();
    const contentType = response.headers.get('content-type') || 'application/octet-stream';
    
    return new NextResponse(fileBuffer, {
      status: 200,
      headers: {
        'Content-Type': contentType,
        'Cache-Control': 'public, max-age=31536000, immutable',
      },
    });
  } catch (error) {
    console.error('File proxy error:', error);
    return new NextResponse('File not found', { status: 404 });
  }
}
