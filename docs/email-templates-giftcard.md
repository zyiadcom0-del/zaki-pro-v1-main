# E-Gift Card Email Templates
## Zaki Style - Automated Email System Documentation

This document outlines the email templates required for the E-Gift Card purchase flow. All emails must match the Zaki Style brand identity: **Matte Black (#121212) & Mustard Gold (#D4AF37)**.

---

## 1. SENDER'S CONFIRMATION EMAIL (Buyer Receipt)

### Email Subject
```
Your Gift Card for [Recipient Name] is on its way! - Zaki Style
```

### Email Body (HTML Structure)

```html
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <style>
        body { margin: 0; padding: 0; font-family: 'Montserrat', -apple-system, sans-serif; background-color: #f8f8f8; }
        .container { max-width: 600px; margin: 0 auto; background-color: #ffffff; }
        .header { background-color: #121212; padding: 40px 20px; text-align: center; }
        .logo { height: 60px; filter: brightness(0) invert(1); }
        .content { padding: 40px 30px; }
        .gold-text { color: #D4AF37; font-weight: bold; }
        .button { background-color: #D4AF37; color: #ffffff; padding: 16px 40px; text-decoration: none; display: inline-block; font-weight: bold; text-transform: uppercase; letter-spacing: 0.2em; font-size: 11px; margin: 20px 0; }
        .details-box { background-color: #f8f8f8; padding: 20px; margin: 20px 0; border-left: 4px solid #D4AF37; }
        .footer { background-color: #121212; color: #ffffff; padding: 30px; text-align: center; font-size: 11px; }
    </style>
</head>
<body>
    <div class="container">
        <!-- Header -->
        <div class="header">
            <img src="[YOUR_LOGO_URL]" alt="Zaki Style" class="logo">
            <p style="color: #D4AF37; font-size: 10px; letter-spacing: 0.4em; text-transform: uppercase; margin-top: 15px;">Handcrafted Luxury</p>
        </div>

        <!-- Main Content -->
        <div class="content">
            <h1 style="font-family: 'Playfair Display', serif; font-size: 32px; color: #121212; margin-bottom: 10px;">Thank You for Your Purchase!</h1>
            <p style="color: #666; line-height: 1.8; font-size: 14px;">
                Dear <strong>[SENDER_NAME]</strong>,
            </p>
            <p style="color: #666; line-height: 1.8; font-size: 14px;">
                Your E-Gift Card has been successfully purchased. We've sent your gift to <strong class="gold-text">[RECIPIENT_NAME]</strong> at <strong>[RECIPIENT_EMAIL]</strong>. They will receive it in their inbox shortly.
            </p>

            <!-- Order Details -->
            <div class="details-box">
                <h3 style="margin: 0 0 15px 0; font-size: 12px; text-transform: uppercase; letter-spacing: 0.3em; color: #121212;">Order Summary</h3>
                <table style="width: 100%; font-size: 14px; color: #333;">
                    <tr>
                        <td style="padding: 8px 0;">Order ID:</td>
                        <td style="text-align: right; font-weight: bold;">[ORDER_ID]</td>
                    </tr>
                    <tr>
                        <td style="padding: 8px 0;">Gift Card Amount:</td>
                        <td style="text-align: right; font-weight: bold; color: #D4AF37;">[AMOUNT] EGP</td>
                    </tr>
                    <tr>
                        <td style="padding: 8px 0;">Recipient:</td>
                        <td style="text-align: right; font-weight: bold;">[RECIPIENT_NAME]</td>
                    </tr>
                    <tr>
                        <td style="padding: 8px 0;">Recipient's Email:</td>
                        <td style="text-align: right;">[RECIPIENT_EMAIL]</td>
                    </tr>
                    <tr>
                        <td style="padding: 8px 0;">Purchase Date:</td>
                        <td style="text-align: right;">[PURCHASE_DATE]</td>
                    </tr>
                </table>
            </div>

            <p style="color: #666; line-height: 1.8; font-size: 14px;">
                You will receive a separate invoice for your records.
            </p>
        </div>

        <!-- Footer -->
        <div class="footer">
            <p style="margin: 0 0 15px 0; font-size: 11px; color: #D4AF37; letter-spacing: 0.3em;">FOLLOW US</p>
            <p style="margin: 0 0 20px 0;">
                <a href="[FACEBOOK_URL]" style="color: #ffffff; text-decoration: none; margin: 0 10px;">Facebook</a> |
                <a href="[INSTAGRAM_URL]" style="color: #ffffff; text-decoration: none; margin: 0 10px;">Instagram</a>
            </p>
            <p style="margin: 0; font-size: 10px; color: #999;">© 2026 Zaki Style. All rights reserved.</p>
            <p style="margin: 10px 0 0 0; font-size: 10px; color: #999;">care@zakistyle.global | Find Our Stores</p>
        </div>
    </div>
</body>
</html>
```

---

## 2. RECIPIENT'S GIFT EMAIL (The Most Important)

### Email Subject
```
🎁 A Special Gift from [SENDER_NAME] – Handcrafted Luxury by Zaki design
```

### Email Body (HTML Structure)

```html
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <style>
        body { margin: 0; padding: 0; font-family: 'Montserrat', -apple-system, sans-serif; background: linear-gradient(135deg, #1a1a1a 0%, #0f0f0f 100%); }
        .container { max-width: 600px; margin: 40px auto; background-color: #ffffff; box-shadow: 0 20px 60px rgba(0,0,0,0.3); }
        .header { background-color: #121212; padding: 50px 20px; text-align: center; position: relative; }
        .logo { height: 70px; filter: brightness(0) invert(1); }
        .gift-badge { background: linear-gradient(135deg, #D4AF37 0%, #f4d35e 100%); color: #121212; padding: 8px 20px; font-size: 10px; letter-spacing: 0.4em; text-transform: uppercase; font-weight: bold; display: inline-block; margin-top: 20px; }
        .content { padding: 50px 40px; }
        .card-mockup { background: linear-gradient(135deg, #121212 0%, #1a1a1a 100%); padding: 40px; margin: 30px 0; border-radius: 12px; position: relative; overflow: hidden; border: 2px solid #D4AF37; }
        .card-mockup::before { content: ''; position: absolute; top: 0; left: 0; right: 0; bottom: 0; background: radial-gradient(circle at top right, #D4AF37 0%, transparent 50%), radial-gradient(circle at bottom left, #D4AF37 0%, transparent 50%); opacity: 0.05; }
        .gift-code { background-color: #D4AF37; color: #121212; padding: 20px; text-align: center; font-size: 24px; font-weight: bold; letter-spacing: 0.2em; font-family: 'Courier New', monospace; margin: 20px 0; border-radius: 4px; box-shadow: 0 4px 15px rgba(212, 175, 55, 0.3); }
        .cta-button { background-color: #121212; color: #ffffff; padding: 18px 50px; text-decoration: none; display: inline-block; font-weight: bold; text-transform: uppercase; letter-spacing: 0.3em; font-size: 12px; margin: 30px 0; transition: all 0.3s; border: 2px solid #121212; }
        .cta-button:hover { background-color: #D4AF37; border-color: #D4AF37; color: #121212; }
        .message-box { background-color: #f8f8f8; padding: 25px; border-left: 4px solid #D4AF37; margin: 30px 0; font-style: italic; }
        .footer { background-color: #121212; color: #ffffff; padding: 40px; text-align: center; }
    </style>
</head>
<body>
    <div class="container">
        <!-- Header -->
        <div class="header">
            <img src="[YOUR_LOGO_URL]" alt="Zaki Style" class="logo">
            <div class="gift-badge">You've Received a Gift</div>
        </div>

        <!-- Main Content -->
        <div class="content">
            <h1 style="font-family: 'Playfair Display', serif; font-size: 36px; color: #121212; text-align: center; margin-bottom: 20px; line-height: 1.2;">A Gift of Luxury<br>Awaits You</h1>
            
            <p style="color: #666; line-height: 1.8; font-size: 16px; text-align: center; margin-bottom: 30px;">
                Hi <strong>[RECIPIENT_NAME]</strong>,
            </p>

            <p style="color: #666; line-height: 1.8; font-size: 16px; text-align: center;">
                <strong style="color: #D4AF37;">[SENDER_NAME]</strong> has sent you a Gift Card worth <strong style="color: #D4AF37; font-size: 20px;">[AMOUNT] EGP</strong> to spend at Zaki Style.
            </p>

            <!-- Gift Card Mockup -->
            <div class="card-mockup">
                <div style="position: relative; z-index: 10;">
                    <img src="[YOUR_LOGO_URL]" alt="Zaki Style" style="height: 50px; filter: brightness(0) invert(1); margin-bottom: 20px;">
                    <p style="color: #999; font-size: 10px; letter-spacing: 0.4em; text-transform: uppercase; margin: 0;">E-Gift Card</p>
                    <p style="color: #D4AF37; font-size: 42px; font-family: 'Playfair Display', serif; font-weight: bold; font-style: italic; margin: 15px 0;">[AMOUNT] EGP</p>
                    <p style="color: #666; font-size: 9px; letter-spacing: 0.3em; text-transform: uppercase;">Redeemable Online Only</p>
                </div>
            </div>

            <!-- Gift Code -->
            <div class="gift-code">
                CODE: [UNIQUE_GIFT_CODE]
            </div>

            <p style="color: #999; font-size: 12px; text-align: center; margin-top: 10px;">
                Copy this code to use at checkout or check your balance
            </p>

            <!-- Personal Message (if provided) -->
            [IF_MESSAGE_EXISTS]
            <div class="message-box">
                <p style="margin: 0 0 10px 0; font-size: 11px; text-transform: uppercase; letter-spacing: 0.3em; color: #D4AF37; font-weight: bold;">Personal Message from [SENDER_NAME]:</p>
                <p style="margin: 0; color: #333; font-size: 15px; line-height: 1.8;">"[SENDER_MESSAGE]"</p>
            </div>
            [END_IF]

            <!-- CTA Button -->
            <div style="text-align: center;">
                <a href="[YOUR_WEBSITE_URL]" class="cta-button">Shop Now</a>
            </div>

            <!-- Instructions -->
            <div style="background-color: #f8f8f8; padding: 25px; margin-top: 40px; border-radius: 4px;">
                <h3 style="margin: 0 0 15px 0; font-size: 12px; text-transform: uppercase; letter-spacing: 0.3em; color: #121212;">How to Use Your Gift Card</h3>
                <ol style="color: #666; line-height: 2; font-size: 13px; padding-left: 20px;">
                    <li>Browse our curated collection at zakistyle.global</li>
                    <li>Add items to your cart</li>
                    <li>Enter your gift card code at checkout</li>
                    <li>The amount will be deducted from your total</li>
                </ol>
                <p style="color: #999; font-size: 11px; margin-top: 15px; line-height: 1.6;">
                    <strong>Note:</strong> Your gift card has no expiration date. If your purchase is less than the gift card value, the remaining balance stays on your card for future use.
                </p>
            </div>

            <!-- Check Balance -->
            <p style="text-align: center; margin-top: 30px; color: #666; font-size: 13px;">
                Need to check your balance? <a href="[YOUR_WEBSITE_URL]/gift-card" style="color: #D4AF37; text-decoration: none; font-weight: bold;">Click here</a>
            </p>
        </div>

        <!-- Footer -->
        <div class="footer">
            <p style="margin: 0 0 10px 0; font-size: 14px; font-style: italic; color: #D4AF37;">
                "Thank you for choosing Zaki. Handcrafted luxury, especially for you."
            </p>
            <p style="margin: 20px 0; font-size: 11px; color: #999; letter-spacing: 0.3em;">FOLLOW US</p>
            <p style="margin: 0 0 20px 0;">
                <a href="[FACEBOOK_URL]" style="color: #D4AF37; text-decoration: none; margin: 0 10px;">Facebook</a> |
                <a href="[INSTAGRAM_URL]" style="color: #D4AF37; text-decoration: none; margin: 0 10px;">Instagram</a>
            </p>
            <p style="margin: 20px 0 0 0; font-size: 10px; color: #666;">
                Questions? Contact us at <a href="mailto:care@zakistyle.global" style="color: #D4AF37; text-decoration: none;">care@zakistyle.global</a>
            </p>
            <p style="margin: 15px 0 0 0; font-size: 10px; color: #666;">
                <a href="[YOUR_WEBSITE_URL]/gift-card" style="color: #D4AF37; text-decoration: none;">Find Our Stores</a> | 
                <a href="[TERMS_URL]" style="color: #D4AF37; text-decoration: none;">Terms & Conditions</a>
            </p>
            <p style="margin: 20px 0 0 0; font-size: 9px; color: #555;">© 2026 Zaki Style. All rights reserved.</p>
        </div>
    </div>
</body>
</html>
```

---

## 3. TECHNICAL REQUIREMENTS

### Backend Implementation Notes

1. **Unique Code Generation**
   - Format: `ZAKI-XXXX-XXXX-XXXX` (16 characters)
   - Must be cryptographically secure and unique
   - Store in database with: amount, purchase_date, recipient_email, sender_name, status (active/used/expired)

2. **Email Trigger Events**
   - Send both emails within 24 hours of successful payment
   - Sender email: Immediate after payment confirmation
   - Recipient email: Can be scheduled or immediate based on sender preference

3. **Balance Checker Integration**
   - API endpoint: `/api/gift-card/check-balance`
   - Input: Gift card code
   - Output: Remaining balance (in EGP)

4. **Checkout Integration**
   - API endpoint: `/api/gift-card/apply`
   - Validate code exists and has balance
   - Deduct amount from gift card balance
   - Update order total

---

## 4. DYNAMIC PLACEHOLDERS

Replace these placeholders with actual data:

| Placeholder | Description |
|-------------|-------------|
| `[SENDER_NAME]` | Buyer's full name |
| `[RECIPIENT_NAME]` | Gift recipient's full name |
| `[RECIPIENT_EMAIL]` | Gift recipient's email address |
| `[AMOUNT]` | Gift card value (numeric) |
| `[ORDER_ID]` | Unique order reference |
| `[PURCHASE_DATE]` | Date of purchase |
| `[UNIQUE_GIFT_CODE]` | Generated gift card code |
| `[SENDER_MESSAGE]` | Personal message (optional) |
| `[YOUR_LOGO_URL]` | Full URL to logo image |
| `[YOUR_WEBSITE_URL]` | Main website URL |
| `[FACEBOOK_URL]` | Facebook page URL |
| `[INSTAGRAM_URL]` | Instagram profile URL |
| `[TERMS_URL]` | Terms & Conditions page URL |

---

## 5. MOBILE RESPONSIVENESS

Add this to the `<head>` section for mobile optimization:

```html
<style>
    @media only screen and (max-width: 600px) {
        .container { margin: 0 !important; }
        .content { padding: 30px 20px !important; }
        .gift-code { font-size: 18px !important; padding: 15px !important; }
        h1 { font-size: 28px !important; }
        .cta-button { padding: 15px 30px !important; font-size: 11px !important; }
    }
</style>
```

---

**End of Email Templates Documentation**
