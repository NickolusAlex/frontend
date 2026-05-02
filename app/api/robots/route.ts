import { NextResponse } from 'next/server';

// This demonstrates Next.js API routes (optional backend skill)
export async function GET() {
  // Proxy to FastAPI or return mock data
  const mockRobots = [
    { id: 1, name: "Robot-01", status: "active", battery: 87 },
    { id: 2, name: "Robot-02", status: "charging", battery: 62 },
  ];
  
  return NextResponse.json(mockRobots);
}