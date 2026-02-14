// Email Service using Resend REST API (works from browser)
// الـ API Key بتاع Resend
const RESEND_API_KEY = 're_2LrwioFW_BMwQbBSMsLHVEKPiRXbrwy8s';

// إيميلك الثابت عشان يوصلك نسخة دايماً
const ADMIN_EMAIL = 'zyiadcom0@gmail.com';

export const sendGiftCardEmail = async (email: string, amount: number, orderId: string) => {
    try {
        console.log("📧 Sending gift card email...");
        console.log("To:", email, "| Admin copy:", ADMIN_EMAIL);
        console.log("Amount:", amount, "| Order ID:", orderId);

        const response = await fetch('https://api.resend.com/emails', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${RESEND_API_KEY}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                from: 'Zaki Design <onboarding@resend.dev>',
                to: [email, ADMIN_EMAIL], // الإيميل والنسخة الثابتة
                subject: `🎁 Gift Card Order #${orderId} - ${amount} EGP`,
                html: `
                    <div style="direction: rtl; font-family: 'Segoe UI', sans-serif; padding: 30px; max-width: 600px; margin: 0 auto; border: 2px solid #D4AF37; border-radius: 12px; background: linear-gradient(135deg, #1a1a1a 0%, #0f0f0f 100%); color: #fff;">
                        <div style="text-align: center; margin-bottom: 30px;">
                            <h1 style="color: #D4AF37; font-size: 28px; margin: 0;">🎁 Zaki Design</h1>
                            <p style="color: #999; font-size: 12px; letter-spacing: 3px; text-transform: uppercase;">E-Gift Card Confirmation</p>
                        </div>
                        
                        <div style="background: rgba(212,175,55,0.1); border: 1px solid rgba(212,175,55,0.3); border-radius: 8px; padding: 20px; margin-bottom: 20px;">
                            <h2 style="color: #D4AF37; margin: 0 0 10px 0; font-size: 20px;">تم تفعيل بطاقة الهدية بنجاح! ✅</h2>
                            <p style="color: #ccc; margin: 0;">تم استلام طلب الجيفت كارد وتم تأكيده.</p>
                        </div>
                        
                        <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
                            <tr>
                                <td style="padding: 12px; border-bottom: 1px solid #333; color: #999;">رقم الطلب:</td>
                                <td style="padding: 12px; border-bottom: 1px solid #333; color: #D4AF37; font-weight: bold; font-size: 16px;">${orderId}</td>
                            </tr>
                            <tr>
                                <td style="padding: 12px; border-bottom: 1px solid #333; color: #999;">قيمة البطاقة:</td>
                                <td style="padding: 12px; border-bottom: 1px solid #333; color: #D4AF37; font-weight: bold; font-size: 20px;">${amount.toLocaleString()} EGP</td>
                            </tr>
                            <tr>
                                <td style="padding: 12px; border-bottom: 1px solid #333; color: #999;">إيميل العميل:</td>
                                <td style="padding: 12px; border-bottom: 1px solid #333; color: #fff;">${email}</td>
                            </tr>
                            <tr>
                                <td style="padding: 12px; color: #999;">كود الخصم:</td>
                                <td style="padding: 12px; color: #D4AF37; font-weight: bold; font-size: 18px; letter-spacing: 2px;">${orderId}</td>
                            </tr>
                        </table>
                        
                        <div style="text-align: center; padding: 15px; background: rgba(212,175,55,0.05); border-radius: 8px; border: 1px solid rgba(212,175,55,0.15);">
                            <p style="font-size: 11px; color: #666; margin: 0;">يمكن استخدام هذا الكود في عملية الشراء القادمة من الموقع</p>
                            <p style="font-size: 10px; color: #555; margin: 5px 0 0 0;">zakistyle.global</p>
                        </div>
                    </div>
                `
            }),
        });

        const data = await response.json();

        if (response.ok) {
            console.log("✅ Email sent successfully!", data);
            return { success: true, data };
        } else {
            console.error("❌ Email API error:", data);
            return { success: false, error: data };
        }
    } catch (error) {
        console.error("❌ Failed to send email:", error);
        return { success: false, error };
    }
};