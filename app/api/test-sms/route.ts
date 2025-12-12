import { NextResponse } from 'next/server';
import { sendDelegationSMS } from '../../../lib/sms';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
    try {
        const { phone } = await request.json();

        console.log('Testing SMS to:', phone);

        // Debug Env Vars availability (masking values)
        const envStatus = {
            TWILIO_ACCOUNT_SID: process.env.TWILIO_ACCOUNT_SID ? `✅ Set (Length: ${process.env.TWILIO_ACCOUNT_SID.trim().length})` : '❌ MISSING',
            TWILIO_AUTH_TOKEN: process.env.TWILIO_AUTH_TOKEN ? `✅ Set (Length: ${process.env.TWILIO_AUTH_TOKEN.trim().length})` : '❌ MISSING',
            TWILIO_PHONE_NUMBER: process.env.TWILIO_PHONE_NUMBER ? '✅ Set' : '❌ MISSING',
            TEST_PHONE_NUMBER: process.env.TEST_PHONE_NUMBER ? '✅ Set' : 'Using Hardcoded/Default'
        };

        const allKeys = Object.keys(process.env).filter(k => !k.includes('SECRET') && !k.includes('TOKEN') && !k.includes('KEY'));

        console.log('SMS Test Env Status:', envStatus);
        console.log('All Available Keys:', allKeys);

        const result = await sendDelegationSMS(
            '1111',
            'Test Office',
            'http://test.com',
            'Test Service'
        );

        return NextResponse.json({
            success: result.success,
            error: result.error,
            envCheck: envStatus,
            availableKeys: allKeys,
            details: result
        });
    } catch (error: any) {
        return NextResponse.json({
            success: false,
            error: error.message
        }, { status: 500 });
    }
}
