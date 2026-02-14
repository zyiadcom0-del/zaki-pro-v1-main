# Invoice Design & Order Summary
## Zaki Style - Premium Invoice Template

This document outlines the invoice design specifications for Zaki Style orders, including standard product orders and gift card purchases.

---

## Design Specifications

### Brand Colors
- **Primary Black**: `#121212` (Matte Black)
- **Mustard Gold**: `#D4AF37` (Accent color)
- **Off-White**: `#F8F8F8` (Background)
- **Text Primary**: `#1A1A1A`
- **Text Secondary**: `#666666`

### Typography
- **Headers**: Playfair Display (Serif) - Bold Italic
- **Body**: Montserrat (Sans-serif)
- **Numbers**: Montserrat Bold

---

## Invoice Layout (HTML/PDF Structure)

```html
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <style>
        @page { size: A4; margin: 0; }
        body { margin: 0; padding: 0; font-family: 'Montserrat', sans-serif; color: #1A1A1A; }
        .invoice-container { max-width: 800px; margin: 0 auto; background: #ffffff; }
        .header { background-color: #121212; padding: 40px; text-align: center; }
        .logo { height: 60px; filter: brightness(0) invert(1); }
        .invoice-title { color: #D4AF37; font-size: 14px; letter-spacing: 0.4em; text-transform: uppercase; margin-top: 20px; font-weight: bold; }
        .content { padding: 50px; }
        .section-title { color: #D4AF37; font-size: 12px; letter-spacing: 0.3em; text-transform: uppercase; margin-bottom: 15px; font-weight: bold; border-bottom: 2px solid #D4AF37; padding-bottom: 8px; }
        .info-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; margin: 30px 0; }
        .info-block { background: #F8F8F8; padding: 20px; }
        .info-label { font-size: 10px; text-transform: uppercase; letter-spacing: 0.2em; color: #666; margin-bottom: 5px; }
        .info-value { font-size: 13px; font-weight: 600; color: #1A1A1A; }
        table { width: 100%; border-collapse: collapse; margin: 30px 0; }
        th { background-color: #F8F8F8; padding: 15px; text-align: left; font-size: 10px; text-transform: uppercase; letter-spacing: 0.2em; color: #666; border-bottom: 2px solid #D4AF37; }
        td { padding: 20px 15px; border-bottom: 1px solid #f0f0f0; font-size: 13px; }
        .product-img { width: 60px; height: 80px; object-fit: cover; }
        .summary-row { background-color: #F8F8F8; }
        .total-row { background-color: #121212; color: white; font-weight: bold; font-size: 16px; }
        .total-row td { border: none; padding: 20px 15px; }
        .gold-price { color: #D4AF37; font-weight: bold; }
        .footer { background-color: #121212; color: #ffffff; padding: 30px; text-align: center; font-size: 11px; }
        .thank-you { font-family: 'Playfair Display', serif; font-style: italic; font-size: 16px; color: #D4AF37; margin-bottom: 20px; }
    </style>
</head>
<body>
    <div class="invoice-container">
        
        <!-- HEADER -->
        <div class="header">
            <img src="[LOGO_URL]" alt="Zaki Style" class="logo">
            <div class="invoice-title">Invoice / فاتورة</div>
        </div>

        <!-- CONTENT -->
        <div class="content">
            
            <!-- Invoice Details -->
            <div style="display: flex; justify-content: space-between; margin-bottom: 40px;">
                <div>
                    <p class="info-label">Invoice Number</p>
                    <p style="font-size: 18px; font-weight: bold; color: #D4AF37; font-family: 'Courier New', monospace;">#ZKI-[INVOICE_NUMBER]</p>
                </div>
                <div style="text-align: right;">
                    <p class="info-label">Invoice Date</p>
                    <p class="info-value">[DATE]</p>
                    <p class="info-label" style="margin-top: 10px;">Order ID</p>
                    <p class="info-value">#[ORDER_ID]</p>
                </div>
            </div>

            <!-- Customer & Shipping Information -->
            <div class="section-title">Customer Information</div>
            <div class="info-grid">
                <div class="info-block">
                    <p class="info-label">Billing Address</p>
                    <p class="info-value">
                        [CUSTOMER_NAME]<br>
                        [BILLING_ADDRESS_LINE1]<br>
                        [BILLING_ADDRESS_LINE2]<br>
                        [CITY], [POSTAL_CODE]<br>
                        Egypt
                    </p>
                    <p class="info-label" style="margin-top: 15px;">Email</p>
                    <p class="info-value">[EMAIL]</p>
                    <p class="info-label" style="margin-top: 15px;">Phone</p>
                    <p class="info-value">[PHONE]</p>
                </div>
                <div class="info-block">
                    <p class="info-label">Shipping Address</p>
                    <p class="info-value">
                        [RECIPIENT_NAME]<br>
                        [SHIPPING_ADDRESS_LINE1]<br>
                        [SHIPPING_ADDRESS_LINE2]<br>
                        [CITY], [POSTAL_CODE]<br>
                        Egypt
                    </p>
                    <p class="info-label" style="margin-top: 15px;">Delivery Method</p>
                    <p class="info-value">[SHIPPING_METHOD]</p>
                </div>
            </div>

            <!-- Order Items -->
            <div class="section-title">Order Details</div>
            <table>
                <thead>
                    <tr>
                        <th style="width: 80px;">Image</th>
                        <th>Product</th>
                        <th>Size/Color</th>
                        <th style="text-align: center;">Qty</th>
                        <th style="text-align: right;">Unit Price</th>
                        <th style="text-align: right;">Subtotal</th>
                    </tr>
                </thead>
                <tbody>
                    <!-- REPEAT FOR EACH ITEM -->
                    <tr>
                        <td><img src="[PRODUCT_IMAGE_URL]" alt="Product" class="product-img"></td>
                        <td>
                            <strong>[PRODUCT_NAME]</strong><br>
                            <span style="font-size: 11px; color: #999;">[PRODUCT_BRAND]</span>
                        </td>
                        <td style="color: #666;">[SIZE] / [COLOR]</td>
                        <td style="text-align: center; font-weight: bold;">[QUANTITY]</td>
                        <td style="text-align: right;">[UNIT_PRICE] EGP</td>
                        <td style="text-align: right; font-weight: bold;">[ITEM_TOTAL] EGP</td>
                    </tr>
                    <!-- END REPEAT -->
                </tbody>
            </table>

            <!-- Order Summary -->
            <table style="margin-top: 40px;">
                <tr class="summary-row">
                    <td colspan="5" style="text-align: right; text-transform: uppercase; letter-spacing: 0.2em; font-size: 11px;">Subtotal:</td>
                    <td style="text-align: right; font-weight: bold;">[SUBTOTAL] EGP</td>
                </tr>
                <tr class="summary-row">
                    <td colspan="5" style="text-align: right; text-transform: uppercase; letter-spacing: 0.2em; font-size: 11px;">Shipping Fees:</td>
                    <td style="text-align: right; font-weight: bold;">[SHIPPING_FEE] EGP</td>
                </tr>
                
                <!-- CONDITIONAL: If discount applied -->
                [IF_DISCOUNT_EXISTS]
                <tr class="summary-row">
                    <td colspan="5" style="text-align: right; text-transform: uppercase; letter-spacing: 0.2em; font-size: 11px;">Discount ([DISCOUNT_CODE]):</td>
                    <td style="text-align: right; font-weight: bold; color: #D4AF37;">-[DISCOUNT_AMOUNT] EGP</td>
                </tr>
                [END_IF]

                <!-- CONDITIONAL: If gift card applied -->
                [IF_GIFTCARD_APPLIED]
                <tr class="summary-row">
                    <td colspan="5" style="text-align: right; text-transform: uppercase; letter-spacing: 0.2em; font-size: 11px;">E-Gift Card Applied ([GIFT_CARD_CODE]):</td>
                    <td style="text-align: right; font-weight: bold; color: #D4AF37;">-[GIFTCARD_AMOUNT] EGP</td>
                </tr>
                [END_IF]

                <tr class="total-row">
                    <td colspan="5" style="text-align: right; text-transform: uppercase; letter-spacing: 0.3em; font-size: 13px;">GRAND TOTAL:</td>
                    <td style="text-align: right; font-size: 20px; color: #D4AF37;">[GRAND_TOTAL] EGP</td>
                </tr>
            </table>

            <!-- Payment Information -->
            <div class="section-title" style="margin-top: 50px;">Payment Information</div>
            <div class="info-block">
                <div style="display: flex; justify-content: space-between;">
                    <div>
                        <p class="info-label">Payment Method</p>
                        <p class="info-value">[PAYMENT_METHOD]</p>
                    </div>
                    <div>
                        <p class="info-label">Payment Status</p>
                        <p style="font-weight: bold; color: #28a745; text-transform: uppercase; font-size: 13px;">[PAYMENT_STATUS]</p>
                    </div>
                    <div>
                        <p class="info-label">Transaction ID</p>
                        <p class="info-value">[TRANSACTION_ID]</p>
                    </div>
                </div>
            </div>

            <!-- Important Notes -->
            <div style="margin-top: 40px; padding: 20px; background-color: #F8F8F8; border-left: 4px solid #D4AF37;">
                <p class="info-label">Important Notes</p>
                <ul style="margin: 10px 0; padding-left: 20px; font-size: 12px; color: #666; line-height: 1.8;">
                    <li>This is a computer-generated invoice and does not require a signature.</li>
                    <li>Please keep this invoice for your records.</li>
                    <li>For returns or exchanges, please refer to our Return Policy within 14 days of delivery.</li>
                    <li>For any inquiries, contact us at <strong>care@zakistyle.global</strong></li>
                </ul>
            </div>

        </div>

        <!-- FOOTER -->
        <div class="footer">
            <p class="thank-you">"Thank you for choosing Zaki. Handcrafted luxury, especially for you."</p>
            <p style="margin: 10px 0; font-size: 11px; color: #D4AF37; letter-spacing: 0.3em;">ZAKI STYLE GLOBAL</p>
            <p style="margin: 5px 0; color: #999;">care@zakistyle.global | +20 123 456 7890</p>
            <p style="margin: 15px 0; color: #999;">
                <a href="[FACEBOOK_URL]" style="color: #D4AF37; text-decoration: none; margin: 0 10px;">Facebook</a> |
                <a href="[INSTAGRAM_URL]" style="color: #D4AF37; text-decoration: none; margin: 0 10px;">Instagram</a> |
                <a href="[WEBSITE_URL]" style="color: #D4AF37; text-decoration: none; margin: 0 10px;">zakistyle.global</a>
            </p>
            <p style="margin: 20px 0 0 0; font-size: 9px; color: #666;">© 2026 Zaki Style. All rights reserved.</p>
        </div>

    </div>
</body>
</html>
```

---

## Dynamic Placeholders

| Placeholder | Description | Example |
|-------------|-------------|---------|
| `[INVOICE_NUMBER]` | Unique invoice ID | 2026-0001234 |
| `[DATE]` | Invoice generation date | February 10, 2026 |
| `[ORDER_ID]` | Order reference | ZKI-7234X |
| `[CUSTOMER_NAME]` | Full customer name | John Smith |
| `[EMAIL]` | Customer email | john@example.com |
| `[PHONE]` | Customer phone | +20 123 456 7890 |
| `[BILLING_ADDRESS_LINE1]` | Address line 1 | 123 Nile View Towers |
| `[BILLING_ADDRESS_LINE2]` | Address line 2 | Apartment 45 |
| `[CITY]` | City name | Cairo |
| `[POSTAL_CODE]` | Postal code | 11511 |
| `[SHIPPING_METHOD]` | Delivery method | Express Delivery (2-3 Days) |
| `[PRODUCT_IMAGE_URL]` | Product thumbnail URL | https://... |
| `[PRODUCT_NAME]` | Product name | Padded Waterproof Jacket |
| `[PRODUCT_BRAND]` | Brand name | Zaki Style |
| `[SIZE]` | Product size | L |
| `[COLOR]` | Product color | Black |
| `[QUANTITY]` | Item quantity | 1 |
| `[UNIT_PRICE]` | Price per unit | 4,200 |
| `[ITEM_TOTAL]` | Line total | 4,200 |
| `[SUBTOTAL]` | Cart subtotal | 4,200 |
| `[SHIPPING_FEE]` | Delivery fee | 150 |
| `[DISCOUNT_CODE]` | Coupon code | WINTER20 |
| `[DISCOUNT_AMOUNT]` | Discount value | 840 |
| `[GIFT_CARD_CODE]` | Gift card code | ZAKI-1234-5678-9012 |
| `[GIFTCARD_AMOUNT]` | Gift card deduction | 500 |
| `[GRAND_TOTAL]` | Final total | 3,510 |
| `[PAYMENT_METHOD]` | Payment type | Credit Card (Visa ****1234) |
| `[PAYMENT_STATUS]` | Status | PAID / PENDING |
| `[TRANSACTION_ID]` | Payment reference | TXN-ABC123XYZ |

---

## Special Cases

### E-Gift Card Purchase Invoice

When the order contains only an E-Gift Card:

```html
<tr>
    <td><img src="[LOGO_URL]" alt="Gift Card" class="product-img" style="padding: 10px; background: #121212; object-fit: contain;"></td>
    <td>
        <strong>E-Gift Card</strong><br>
        <span style="font-size: 11px; color: #999;">Digital Product</span>
    </td>
    <td style="color: #666;">
        Recipient: [RECIPIENT_EMAIL]<br>
        <span style="font-size: 10px;">Code: [GIFT_CARD_CODE]</span>
    </td>
    <td style="text-align: center; font-weight: bold;">1</td>
    <td style="text-align: right;">[AMOUNT] EGP</td>
    <td style="text-align: right; font-weight: bold;">[AMOUNT] EGP</td>
</tr>
```

### Gift Card Applied to Order

Display clearly in the summary section when a gift card is used:

```html
<tr class="summary-row" style="background-color: #fffbea;">
    <td colspan="5" style="text-align: right;">
        <div style="display: flex; align-items: center; justify-content: flex-end; gap: 8px;">
            <span style="font-size: 18px;">㊗️</span>
            <span style="text-transform: uppercase; letter-spacing: 0.2em; font-size: 11px;">E-Gift Card Applied</span>
            <span style="font-size: 10px; color: #999;">([GIFT_CARD_CODE])</span>
        </div>
    </td>
    <td style="text-align: right; font-weight: bold; color: #D4AF37; font-size: 15px;">-[GIFTCARD_AMOUNT] EGP</td>
</tr>
```

---

## PDF Generation

### Recommended Libraries
- **Node.js**: [Puppeteer](https://pptr.dev/) or [PDFKit](https://pdfkit.org/)
- **PHP**: [TCPDF](https://tcpdf.org/) or [DomPDF](https://github.com/dompdf/dompdf)
- **Python**: [WeasyPrint](https://weasyprint.org/) or [ReportLab](https://www.reportlab.com/)

### PDF Settings
- **Page Size**: A4 (210mm × 297mm)
- **Orientation**: Portrait
- **Margins**: 0mm (handled by HTML padding)
- **Resolution**: 300 DPI minimum
- **File Size**: Optimize to < 500KB

---

## Email Attachment

When sending the invoice via email:

```javascript
{
  subject: "Your Zaki Style Invoice #[INVOICE_NUMBER]",
  attachments: [
    {
      filename: `Zaki_Invoice_[INVOICE_NUMBER].pdf`,
      content: pdfBuffer,
      contentType: "application/pdf"
    }
  ]
}
```

---

**End of Invoice Design Documentation**
