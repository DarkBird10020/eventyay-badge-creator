const PDFDocument = require('pdfkit');
const QRCode = require('qrcode');

const ATTENDEES = [
  { id:'a01', name:'Priya Sharma',    role:'Speaker',   organisation:'TechCorp India',         regId:'REG-2024-001' },
  { id:'a02', name:'Mario Behling',   role:'Organizer', organisation:'FOSSASIA',               regId:'REG-2024-002' },
  { id:'a03', name:'Hong Phuc Dang',  role:'Organizer', organisation:'FOSSASIA',               regId:'REG-2024-003' },
  { id:'a04', name:'Chen Wei',        role:'Speaker',   organisation:'DevHub China',           regId:'REG-2024-004' },
  { id:'a05', name:'Sarah Johnson',   role:'Speaker',   organisation:'Open Source Initiative', regId:'REG-2024-005' },
  { id:'a06', name:'Akira Tanaka',    role:'Volunteer', organisation:'CodeLab Japan',          regId:'REG-2024-006' },
  { id:'a07', name:'Emily Chen',      role:'Attendee',  organisation:'TechConf Singapore',     regId:'REG-2024-007' },
  { id:'a08', name:'Lisa Wang',       role:'Speaker',   organisation:'AI Forge',               regId:'REG-2024-009' },
  { id:'a09', name:'Kavya Reddy',     role:'Volunteer', organisation:'OpenTech Hyderabad',     regId:'REG-2024-010' },
  { id:'a10', name:'Omar Al-Rashid',  role:'Volunteer', organisation:'ArabDev Community',      regId:'REG-2024-011' },
  { id:'a11', name:'James Park',      role:'Attendee',  organisation:'Seoul Tech University',  regId:'REG-2024-012' },
  { id:'a12', name:'Amara Diallo',    role:'Attendee',  organisation:'AfricaOpen Initiative',  regId:'REG-2024-013' }
];

const COLORS = { Speaker:'#7C6CFA', Organizer:'#00D4AA', Volunteer:'#FF8C5A', Attendee:'#4A90D9' };
const W = 300, H = 190;

async function generateQR(text) {
  const dataUrl = await QRCode.toDataURL(text, { width: 90, margin: 1 });
  return Buffer.from(dataUrl.split(',')[1], 'base64');
}

exports.handler = async (event) => {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Content-Type': 'application/json'
  };

  try {
    const body = JSON.parse(event.body || '{}');
    const pageSize = body.pageSize === 'Letter' ? [612, 792] : [595, 842];

    return await new Promise(async (resolve) => {
      const doc = new PDFDocument({ size: pageSize, margin: 30, autoFirstPage: false });
      const chunks = [];
      doc.on('data', c => chunks.push(c));
      doc.on('end', () => {
        const pdf = Buffer.concat(chunks).toString('base64');
        resolve({
          statusCode: 200,
          headers: { ...headers, 'Content-Type': 'application/json' },
          body: JSON.stringify({ pdf, filename: `badges_${Date.now()}.pdf` })
        });
      });

      // 2 badges per row, 3 rows per page
      const cols = 2, margin = 30, gapX = 15, gapY = 15;
      let col = 0, row = 0;

      for (let i = 0; i < ATTENDEES.length; i++) {
        const a = ATTENDEES[i];
        if (col === 0 && row === 0) doc.addPage();

        const x = margin + col * (W + gapX);
        const y = margin + row * (H + gapY);
        const accent = COLORS[a.role] || '#7C6CFA';

        // Badge background
        doc.roundedRect(x, y, W, H, 8).fillColor('#FFFFFF').fill();
        doc.roundedRect(x, y, W, H, 8).strokeColor('#E0E0E0').lineWidth(1).stroke();

        // Top accent bar
        doc.roundedRect(x, y, W, 6, 3).fillColor(accent).fill();

        // Role pill
        doc.roundedRect(x + 14, y + 18, 80, 18, 9).fillColor(accent).fill();
        doc.fontSize(9).fillColor('#FFFFFF').font('Helvetica-Bold')
           .text(a.role.toUpperCase(), x + 14, y + 23, { width: 80, align: 'center' });

        // Name
        doc.fontSize(16).fillColor('#1a1a2e').font('Helvetica-Bold')
           .text(a.name, x + 14, y + 48, { width: 175 });

        // Organisation
        doc.fontSize(10).fillColor('#555').font('Helvetica')
           .text(a.organisation, x + 14, y + 72, { width: 175 });

        // Reg ID
        doc.fontSize(8).fillColor('#888').font('Helvetica')
           .text(a.regId, x + 14, y + 90, { width: 175 });

        // Event name
        doc.fontSize(8).fillColor('#888')
           .text('FOSSASIA Summit 2026', x + 14, y + 106, { width: 175 });

        // QR Code
        try {
          const qrBuf = await generateQR(`https://eventyay.com/checkin/${a.regId}`);
          doc.image(qrBuf, x + W - 96, y + 20, { width: 80, height: 80 });
        } catch(e) {}

        // Cutting guide dots
        doc.circle(x, y, 2).fillColor('#CCC').fill();
        doc.circle(x + W, y, 2).fillColor('#CCC').fill();
        doc.circle(x, y + H, 2).fillColor('#CCC').fill();
        doc.circle(x + W, y + H, 2).fillColor('#CCC').fill();

        col++;
        if (col >= cols) { col = 0; row++; }
        if (row >= 3) { row = 0; col = 0; }
      }

      doc.end();
    });

  } catch (err) {
    return { statusCode: 500, headers, body: JSON.stringify({ error: err.message }) };
  }
};
