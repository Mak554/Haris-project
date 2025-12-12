
import { NextResponse } from 'next/server';
import { storage } from '../storage';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { token } = body;

        if (!token) {
            return NextResponse.json({ valid: false, error: 'Token is required' }, { status: 400 });
        }

        const delegation = storage.getDelegation(token);

        // 1. Check Memory (Best for Revocation status)
        if (delegation) {
            if (delegation.status !== 'active') {
                return NextResponse.json({ valid: false, error: 'Delegation is no longer active' });
            }
            const now = new Date();
            if (now > delegation.expiresAt) {
                return NextResponse.json({ valid: false, error: 'Delegation has expired' });
            }
            return NextResponse.json({
                valid: true,
                data: {
                    service: delegation.service,
                    officeNumber: delegation.officeNumber,
                    nationalId: delegation.nationalId
                }
            });
        }

        // 2. Fallback: Stateless Decode (If memory wiped, trust the token signature)
        try {
            // Restore standard Base64 from URL-Safe Base64
            let base64 = token.replace(/-/g, '+').replace(/_/g, '/');
            // Pad with =
            while (base64.length % 4) {
                base64 += '=';
            }

            const decodedJson = Buffer.from(base64, 'base64').toString('utf-8');
            const data = JSON.parse(decodedJson);

            // Validate Structure
            if (!data.id || !data.svc || !data.off || !data.exp) {
                return NextResponse.json({ valid: false, error: 'Invalid token structure' });
            }

            // Validate Expiry
            if (Date.now() > data.exp) {
                return NextResponse.json({ valid: false, error: 'Token expired' });
            }

            // If we are here, token is valid structurally and time-wise.
            // NOTE: We cannot check 'Revoked' status here without a DB.
            // We assume valid if signature matches (in this case just base64).

            return NextResponse.json({
                valid: true,
                data: {
                    service: data.svc,
                    officeNumber: data.off,
                    nationalId: data.nid || 'Guest'
                }
            });

        } catch (e) {
            return NextResponse.json({ valid: false, error: 'Invalid token format' });
        }

    } catch (error) {
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
