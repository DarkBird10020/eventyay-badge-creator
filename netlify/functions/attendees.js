const ATTENDEES = [
  { id:'a01', name:'Priya Sharma',    role:'Speaker',   organisation:'TechCorp India',          regId:'REG-2024-001', eventId:'fossasia-2026' },
  { id:'a02', name:'Mario Behling',   role:'Organizer', organisation:'FOSSASIA',                regId:'REG-2024-002', eventId:'fossasia-2026' },
  { id:'a03', name:'Hong Phuc Dang',  role:'Organizer', organisation:'FOSSASIA',                regId:'REG-2024-003', eventId:'fossasia-2026' },
  { id:'a04', name:'Chen Wei',        role:'Speaker',   organisation:'DevHub China',            regId:'REG-2024-004', eventId:'fossasia-2026' },
  { id:'a05', name:'Sarah Johnson',   role:'Speaker',   organisation:'Open Source Initiative',  regId:'REG-2024-005', eventId:'fossasia-2026' },
  { id:'a06', name:'Akira Tanaka',    role:'Volunteer', organisation:'CodeLab Japan',           regId:'REG-2024-006', eventId:'fossasia-2026' },
  { id:'a07', name:'Emily Chen',      role:'Attendee',  organisation:'TechConf Singapore',      regId:'REG-2024-007', eventId:'fossasia-2026' },
  { id:'a08', name:'Lisa Wang',       role:'Speaker',   organisation:'AI Forge',                regId:'REG-2024-009', eventId:'fossasia-2026' },
  { id:'a09', name:'Kavya Reddy',     role:'Volunteer', organisation:'OpenTech Hyderabad',      regId:'REG-2024-010', eventId:'fossasia-2026' },
  { id:'a10', name:'Omar Al-Rashid',  role:'Volunteer', organisation:'ArabDev Community',       regId:'REG-2024-011', eventId:'fossasia-2026' },
  { id:'a11', name:'James Park',      role:'Attendee',  organisation:'Seoul Tech University',   regId:'REG-2024-012', eventId:'fossasia-2026' },
  { id:'a12', name:'Amara Diallo',    role:'Attendee',  organisation:'AfricaOpen Initiative',   regId:'REG-2024-013', eventId:'fossasia-2026' }
];

exports.handler = async (event) => {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Content-Type': 'application/json'
  };
  return { statusCode: 200, headers, body: JSON.stringify(ATTENDEES) };
};
