import { NextResponse } from 'next/server';

// Mock database
let violations = [
    {
        id: '1001',
        type: 'Speeding',
        location: 'Riyadh - King Fahd Rd',
        date: '2025-11-20T10:30:00Z',
        amount: 500,
        status: 'Unpaid'
    },
    {
        id: '1002',
        type: 'Illegal Parking',
        location: 'Jeddah - Corniche',
        date: '2025-11-15T14:20:00Z',
        amount: 150,
        status: 'Paid'
    }
];

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');

    // In valid app filtering by userId would happen here
    return NextResponse.json({ violations });
}

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { type, location, amount } = body;

        const newViolation = {
            id: Math.floor(Math.random() * 10000).toString(),
            type: type || 'Speeding',
            location: location || 'Riyadh',
            date: new Date().toISOString(),
            amount: amount || 300,
            status: 'Unpaid'
        };

        violations = [newViolation, ...violations];

        return NextResponse.json({ success: true, violation: newViolation });
    } catch (e) {
        return NextResponse.json({ error: 'Failed to create' }, { status: 500 });
    }
}

export async function PATCH(request: Request) {
    // Handle payment (existing logic assumed)
    try {
        const body = await request.json();
        const { violationIds } = body;

        if (Array.isArray(violationIds)) {
            violations = violations.map(v =>
                violationIds.includes(v.id) ? { ...v, status: 'Paid' } : v
            );
        }

        return NextResponse.json({ success: true });
    } catch (e) {
        return NextResponse.json({ error: 'Failed to update' }, { status: 500 });
    }
}
