
import { NextResponse } from 'next/server';
import { storage } from '../storage';
import { v4 as uuidv4 } from 'uuid';
import { sendDelegationSMS } from '../../../../lib/sms';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { nationalId, service, officeNumber } = body;

        if (!nationalId || !service || !officeNumber) {
            return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
        }

        const id = uuidv4();

        // Create a stateless token (Self-contained)
        const tokenPayload = {
            id,
            nid: nationalId,
            svc: service,
            off: officeNumber,
            exp: new Date(Date.now() + 24 * 60 * 60 * 1000).getTime()
        };
        // URL-Safe Base64
        const token = Buffer.from(JSON.stringify(tokenPayload))
            .toString('base64')
            .replace(/\+/g, '-')
            .replace(/\//g, '_')
            .replace(/=+$/, '');

        const delegation = {
            id: token, // Start indexing by the full token for easy lookup if in memory
            nationalId,
            service,
            officeNumber,
            createdAt: new Date(),
            expiresAt: new Date(tokenPayload.exp),
            status: 'active' as const
        };

        storage.addDelegation(delegation);

        // In a real app, this would be the actual production URL
        const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://absherharis.solutions';
        const accessLink = `${appUrl}/haris/access/${token}`;

        // Send SMS Notification
        const smsResult = await sendDelegationSMS(
            officeNumber,
            'Absher Office ' + officeNumber,
            accessLink,
            service
        );

        if (!smsResult.success) {
            console.error('SMS Send Failed:', smsResult.error);
            // Return error so client knows SMS failed (even if token was created, we treat this as failure for now to debug)
            return NextResponse.json({
                success: false,
                error: `SMS Failed: ${smsResult.error}`,
                token // Optional: could still return token if we want to allow "Success but no SMS", but for now strictly fail.
            }, { status: 500 });
        }

        return NextResponse.json({
            success: true,
            token, // Return the full base64 token
            accessLink,
            smsSid: smsResult.sid,
            smsStatus: smsResult.status // 'queued' or 'sent'
        });

    } catch (error: any) {
        console.error('Create Delegation Error:', error);
        return NextResponse.json({
            success: false,
            error: error.message || 'Internal Server Error',
            details: JSON.stringify(error)
        }, { status: 500 });
    }
}
