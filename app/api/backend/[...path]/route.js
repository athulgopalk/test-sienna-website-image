import { NextResponse } from 'next/server';

// Internal backend URL
const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || 'https://inh9gcb9l8.execute-api.ap-south-1.amazonaws.com';

async function proxyRequest(request, method) {
  try {
    const url = new URL(request.url);
    const pathMatch = url.pathname.match(/\/api\/backend\/(.*)/);
    const targetPath = pathMatch ? pathMatch[1] : '';
    
    // The targetPath already includes 'api/' so we just append it
    const targetUrl = `${BACKEND_URL}/${targetPath}${url.search}`;
    
    // Proxy request to backend
    
    // Build headers
    const headers = {};
    const authHeader = request.headers.get('authorization');
    if (authHeader) {
      headers['Authorization'] = authHeader;
    }
    
    // Handle request body
    let body = null;
    if (method !== 'GET' && method !== 'HEAD') {
      const contentType = request.headers.get('content-type');
      if (contentType && contentType.includes('multipart/form-data')) {
        // For file uploads, pass the FormData directly
        body = await request.formData();
        // Convert FormData to proper format for fetch
        const formData = new FormData();
        for (const [key, value] of body.entries()) {
          formData.append(key, value);
        }
        body = formData;
      } else if (contentType && contentType.includes('application/json')) {
        headers['Content-Type'] = 'application/json';
        body = await request.text();
      }
    }

    const fetchOptions = {
      method,
      headers,
    };
    
    if (body) {
      fetchOptions.body = body;
    }

    const response = await fetch(targetUrl, fetchOptions);
    
    // Handle non-JSON responses (like errors or HTML)
    const contentType = response.headers.get('content-type');
    if (contentType && contentType.includes('application/json')) {
      const data = await response.json();
      return NextResponse.json(data, { status: response.status });
    } else {
      const text = await response.text();
      return NextResponse.json(
        { message: text || 'Backend returned non-JSON response' },
        { status: response.status }
      );
    }
  } catch (error) {
    console.error('Backend proxy error:', error);
    return NextResponse.json(
      { message: error.message || 'Proxy request failed' },
      { status: 500 }
    );
  }
}

export async function GET(request) {
  return proxyRequest(request, 'GET');
}

export async function POST(request) {
  return proxyRequest(request, 'POST');
}

export async function PUT(request) {
  return proxyRequest(request, 'PUT');
}

export async function DELETE(request) {
  return proxyRequest(request, 'DELETE');
}
