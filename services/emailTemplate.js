const emailVerifyTem=({otp})=>{
    return `<body style="margin:0; padding:0; background-color:#f4f6f8; font-family:Arial, Helvetica, sans-serif;">
    
    <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f4f6f8; padding:20px 0;">
      <tr>
        <td align="center">
          
          <!-- Main Container -->
          <table width="100%" cellpadding="0" cellspacing="0" style="max-width:520px; background-color:#ffffff; border-radius:8px; box-shadow:0 4px 12px rgba(0,0,0,0.08); overflow:hidden;">
            
            <!-- Header -->
            <tr>
              <td style="background-color:#0d6efd; padding:20px; text-align:center;">
                <h1 style="margin:0; color:#ffffff; font-size:22px;">Email Verification</h1>
              </td>
            </tr>

            <!-- Body -->
            <tr>
              <td style="padding:30px; color:#333333;">
                <p style="margin:0 0 12px; font-size:15px;">Hi there 👋,</p>

                <p style="margin:0 0 18px; font-size:15px; line-height:1.6;">
                  Thank you for signing up with our store. Please use the OTP code below to verify your email and complete your registration.
                </p>

                <!-- OTP Box -->
                <div style="margin:25px 0; text-align:center;">
                  <span style="display:inline-block; background-color:#f1f5ff; color:#0d6efd; font-size:28px; font-weight:bold; letter-spacing:6px; padding:14px 24px; border-radius:6px;">
                 ${otp}
                  </span>
                </div>

                <p style="margin:0 0 12px; font-size:14px; line-height:1.6;">
                  This OTP is valid for <strong>10 minutes</strong>. Please do not share it with anyone.
                </p>

                <p style="margin:18px 0 0; font-size:14px; color:#666666;">
                  If you didn’t create an account, you can safely ignore this email.
                </p>
              </td>
            </tr>

            <!-- Footer -->
            <tr>
              <td style="background-color:#f8f9fa; padding:16px; text-align:center; font-size:12px; color:#888888;">
                © 2026 YourShop. All rights reserved.
              </td>
            </tr>

          </table>

        </td>
      </tr>
    </table>

  </body>`
}

module.exports={emailVerifyTem}