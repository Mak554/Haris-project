
import { NextResponse } from 'next/server';
import { storage } from '../storage';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { token } = body;

        if (!token) {
            return NextResponse.json({ error: 'Token is required' }, { status: 400 });
        }

        storage.revokeDelegation(token);

        return NextResponse.json({ success: true, message: 'Delegation revoked successfully' });

    } catch (error) {
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
