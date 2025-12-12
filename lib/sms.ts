// lib/sms.ts - Twilio SMS utility
import twilio from 'twilio';

// Office phone numbers database
const officePhoneNumbers: Record<string, string> = {
    '1111': process.env.TEST_PHONE_NUMBER || '+18402293290', // User's verified US number
    '2222': '+18402293290',
    '3333': '+18402293290',
    '4444': '+18402293290',
    '5555': '+18402293290',
};

export async function sendDelegationSMS(
    officeNumber: string,
    officeName: string,
    delegationLink: string,
    serviceName: string
): Promise<{ success: boolean; error?: string; sid?: string; status?: string }> {
    try {
        // Get Twilio credentials from environment variables
        const accountSid = process.env.TWILIO_ACCOUNT_SID?.trim();
        const authToken = process.env.TWILIO_AUTH_TOKEN?.trim();
        const twilioPhoneNumber = process.env.TWILIO_PHONE_NUMBER?.trim();
        const mockMode = process.env.TWILIO_MOCK_MODE === 'true';

        // Check if Twilio is configured
        if (!accountSid || !authToken || !twilioPhoneNumber) {
            console.warn('Twilio not configured. SMS will not be sent.');
            console.log('📱 MOCK SMS MODE - Message that would be sent:');
            console.log('═══════════════════════════════════════');
            console.log(`To: ${officePhoneNumbers[officeNumber] || 'Unknown'}`);
            console.log(`Office: ${officeName}`);
            console.log(`Service: ${serviceName}`);
            console.log(`Link: ${delegationLink}`);
            console.log('═══════════════════════════════════════');
            return {
                success: false,
                error: 'Twilio credentials not configured'
            };
        }

        // Get office phone number
        const toPhoneNumber = officePhoneNumbers[officeNumber];
        if (!toPhoneNumber) {
            console.warn(`No phone number found for office ${officeNumber}`);
            return {
                success: false,
                error: 'Office phone number not found'
            };
        }

        // Create SMS message
        const message = `
🛡️ Absher - Haris Secure Delegation

A new delegation link has been created for your office:

Office: ${officeName}
Service: ${serviceName}

Delegation Link:
${delegationLink}

This link provides limited access to perform the specified service only.

⚠️ Keep this link secure and share only with authorized personnel.
        `.trim();

        // MOCK MODE - Just log the message
        if (mockMode) {
            console.log('📱 MOCK SMS MODE - Message that would be sent:');
            console.log('═══════════════════════════════════════');
            console.log(`From: ${twilioPhoneNumber}`);
            console.log(`To: ${toPhoneNumber}`);
            console.log(`Message:\n${message}`);
            console.log('═══════════════════════════════════════');
            return {
                success: true
            };
        }

        // Initialize Twilio client
        console.log(`Attempting to send SMS from ${twilioPhoneNumber} to ${toPhoneNumber}`);
        const client = twilio(accountSid, authToken);

        // Send SMS
        const result = await client.messages.create({
            body: message,
            from: twilioPhoneNumber,
            to: toPhoneNumber,
        });

        console.log(`✅ SMS sent successfully to ${toPhoneNumber}. SID: ${result.sid}`);

        return {
            success: true,
            sid: result.sid,
            status: result.status
        };

    } catch (error: any) {
        console.error('❌ Error sending SMS:', error);
        console.error('Error details:', {
            message: error.message,
            code: error.code,
            status: error.status,
            moreInfo: error.moreInfo
        });
        return {
            success: false,
            error: error instanceof Error ? error.message : 'Unknown error'
        };
    }
}
