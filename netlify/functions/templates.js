const { v4: uuidv4 } = require('uuid');

const DEFAULT_TEMPLATES = [
  {
    id: 'tpl-001', name: 'Modern Conference', description: 'Clean white minimal layout',
    background: '#FFFFFF', textColor: '#1a1a2e', accentColor: '#7C6CFA',
    fields: [
      { id: 'f1', type: 'name', label: 'Name', x: 40, y: 60, fontSize: 22, bold: true },
      { id: 'f2', type: 'role', label: 'Role', x: 40, y: 90, fontSize: 14, bold: false },
      { id: 'f3', type: 'organisation', label: 'Organisation', x: 40, y: 112, fontSize: 12, bold: false },
      { id: 'f4', type: 'qrcode', label: 'QR Code', x: 200, y: 55, size: 80 },
      { id: 'f5', type: 'event', label: 'FOSSASIA Summit 2026', x: 40, y: 148, fontSize: 10, bold: false }
    ]
  },
  {
    id: 'tpl-002', name: 'Tech Summit', description: 'Dark professional vertical role bar',
    background: '#0D1540', textColor: '#FFFFFF', accentColor: '#00D4AA',
    fields: [
      { id: 'f1', type: 'name', label: 'Name', x: 30, y: 50, fontSize: 20, bold: true },
      { id: 'f2', type: 'role', label: 'Role', x: 30, y: 78, fontSize: 13, bold: false },
      { id: 'f3', type: 'organisation', label: 'Organisation', x: 30, y: 98, fontSize: 11, bold: false },
      { id: 'f4', type: 'qrcode', label: 'QR Code', x: 195, y: 50, size: 85 },
      { id: 'f5', type: 'regid', label: 'Reg ID', x: 30, y: 148, fontSize: 9, bold: false }
    ]
  },
  {
    id: 'tpl-003', name: 'Community Meetup', description: 'Warm colourful QR side layout',
    background: '#FFF8F0', textColor: '#2D1B00', accentColor: '#FF8C5A',
    fields: [
      { id: 'f1', type: 'name', label: 'Name', x: 30, y: 55, fontSize: 21, bold: true },
      { id: 'f2', type: 'role', label: 'Role', x: 30, y: 83, fontSize: 13, bold: false },
      { id: 'f3', type: 'organisation', label: 'Organisation', x: 30, y: 103, fontSize: 11, bold: false },
      { id: 'f4', type: 'qrcode', label: 'QR Code', x: 192, y: 48, size: 90 },
      { id: 'f5', type: 'event', label: 'FOSSASIA Meetup 2026', x: 30, y: 148, fontSize: 10, bold: false }
    ]
  }
];

exports.handler = async (event) => {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'GET,POST,PUT,DELETE,OPTIONS',
    'Content-Type': 'application/json'
  };

  if (event.httpMethod === 'OPTIONS') return { statusCode: 200, headers, body: '' };

  if (event.httpMethod === 'GET') {
    return { statusCode: 200, headers, body: JSON.stringify(DEFAULT_TEMPLATES) };
  }

  if (event.httpMethod === 'POST') {
    const body = JSON.parse(event.body || '{}');
    const tpl = { id: uuidv4(), ...body };
    return { statusCode: 201, headers, body: JSON.stringify(tpl) };
  }

  return { statusCode: 405, headers, body: JSON.stringify({ error: 'Method not allowed' }) };
};
