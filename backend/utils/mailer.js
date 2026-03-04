const nodemailer = require("nodemailer");

/**
 * สร้าง SMTP transporter จาก environment variables
 * ถ้าไม่ได้ตั้งค่า SMTP_HOST จะ return null (ไม่ส่งอีเมล)
 */
function createTransporter() {
    const host = process.env.SMTP_HOST;
    if (!host) return null;

    return nodemailer.createTransport({
        host,
        port: Number(process.env.SMTP_PORT) || 587,
        secure: Number(process.env.SMTP_PORT) === 465,
        auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS,
        },
    });
}

/**
 * ส่งอีเมลผลการประเมินไปยังผู้ถูกประเมิน (โทนสีชมพูพาสเทล)
 * @param {string} toEmail          - อีเมลผู้ถูกประเมิน
 * @param {string} evaluateeName    - ชื่อผู้ถูกประเมิน
 * @param {string} evaluatorName    - ชื่อผู้ประเมิน
 * @param {string} periodName       - ชื่อรอบการประเมิน
 * @param {Array}  results          - [{ indicator_name, topic_title, score, max_score, indicator_type, value_yes_no, notes }]
 */
async function sendResultEmail(toEmail, evaluateeName, evaluatorName, periodName, results) {
    const transporter = createTransporter();

    if (!transporter) {
        console.warn("⚠️  SMTP ไม่ได้ตั้งค่า — ข้ามการส่งอีเมลผลประเมิน");
        console.log("📧  จะส่งไปที่:", toEmail);
        console.log("📋  จำนวนตัวชี้วัด:", results.length);
        return;
    }

    // จัดกลุ่มตาม topic
    const grouped = {};
    for (const r of results) {
        if (!grouped[r.topic_title]) grouped[r.topic_title] = [];
        grouped[r.topic_title].push(r);
    }

    // สร้าง HTML table
    let tableRows = "";
    for (const [topic, items] of Object.entries(grouped)) {
        // --- เปลี่ยนสีพื้นหลังหัวข้อ Group เป็นชมพูอ่อนมาก (#fff0f3) ---
        tableRows += `<tr style="background:#fff0f3;"><td colspan="3" style="padding:12px 10px;font-weight:bold;border:1px solid #eee;color:#a36a7a;">📂 ${topic}</td></tr>`;
        
        for (const item of items) {
            const scoreDisplay =
                item.indicator_type === "yes_no"
                    ? (item.value_yes_no ? "✅ ใช่" : "❌ ไม่ใช่")
                    : `<strong style="color:#d63384;font-size:1.1em;">${item.score ?? "-"}</strong> / ${item.max_score}`;

            tableRows += `
        <tr>
          <td style="padding:10px;border:1px solid #eee;color:#444;">${item.indicator_name}</td>
          <td style="padding:10px;border:1px solid #eee;text-align:center;white-space:nowrap;">${scoreDisplay}</td>
          <td style="padding:10px;border:1px solid #eee;color:#666;font-size:13px;">${item.notes || "-"}</td>
        </tr>`;
        }
    }

    const html = `
  <div style="font-family:'Sarabun','Segoe UI',sans-serif;max-width:650px;margin:20px auto;border-radius:16px;box-shadow: 0 4px 15px rgba(0,0,0,0.05);overflow:hidden;">
    <div style="background:linear-gradient(135deg, #ff9a9e 0%, #fecfef 99%, #fecfef 100%);padding:30px 24px;text-align:center;">
      <h2 style="color:#fff;margin:0;font-size:24px;text-shadow: 1px 1px 2px rgba(0,0,0,0.1);">📊 ผลการประเมินสมรรถนะ</h2>
    </div>
    
    <div style="background:#fff;padding:30px 24px;border:1px solid #f1f1f1;border-top:none;border-radius:0 0 16px 16px;">
      <p style="font-size:16px;color:#333;">เรียน คุณ<strong>${evaluateeName}</strong>,</p>
      <p style="font-size:15px;color:#555;line-height:1.6;">คุณ <strong>${evaluatorName}</strong> ได้ทำการยืนยันผลการประเมินของคุณ สำหรับรอบการประเมิน <strong>${periodName}</strong> เรียบร้อยแล้ว โดยมีรายละเอียดดังนี้:</p>

      <table style="width:100%;border-collapse:separate;border-spacing:0;margin:20px 0;border:1px solid #eee;border-radius:8px;overflow:hidden;">
        <thead>
          <tr style="background:#ffb3c1;color:#fff;">
            <th style="padding:12px 10px;text-align:left;border-bottom:1px solid #eee;">ตัวชี้วัด</th>
            <th style="padding:12px 10px;text-align:center;border-bottom:1px solid #eee;width:100px;">คะแนน</th>
            <th style="padding:12px 10px;text-align:left;border-bottom:1px solid #eee;">หมายเหตุ</th>
          </tr>
        </thead>
        <tbody>
          ${tableRows}
        </tbody>
      </table>

      <div style="margin-top:30px;padding-top:20px;border-top:1px solid #eee;text-align:center;">
        <p style="color:#888;font-size:13px;margin:0;">อีเมลนี้ส่งโดยอัตโนมัติจากระบบประเมินสมรรถนะ<br>กรุณาอย่าตอบกลับอีเมลนี้</p>
      </div>
    </div>
  </div>`;

    const from = process.env.SMTP_FROM || process.env.SMTP_USER;

    try {
        await transporter.sendMail({
            from,
            to: toEmail,
            subject: `📊 ผลการประเมินสมรรถนะของคุณ — รอบ ${periodName}`,
            html,
        });
        console.log("✅  ส่งอีเมลผลประเมินไปยัง", toEmail, "เรียบร้อย");
    } catch (error) {
        console.error("❌  เกิดข้อผิดพลาดในการส่งอีเมล:", error);
    }
}

module.exports = { sendResultEmail };