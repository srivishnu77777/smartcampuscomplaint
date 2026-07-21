/* ==========================================================================
   SUPABASE CLIENT CONFIGURATION & SEED MANAGER
   Project ID: wbyamomabfdvcygjvsvp
   URL: https://wbyamomabfdvcygjvsvp.supabase.co
   ========================================================================== */

const SUPABASE_URL = "https://wbyamomabfdvcygjvsvp.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_HDqxPulRFhl5lZNIaR1UEw_vLMehRSc";

let supabaseClient = null;

// Pre-configured User Accounts
const SUPABASE_USERS = [
  {
    id: "usr-001",
    email: "jordan.hayes@campus.edu",
    name: "Jordan Hayes",
    role: "student",
    student_id: "STU-2024-8841",
    department: "Computer Science & Engineering"
  },
  {
    id: "usr-002",
    email: "elena.rostova@campus.edu",
    name: "Elena Rostova",
    role: "staff",
    staff_id: "STF-2022-4109",
    department: "Electrical & HVAC Maintenance"
  }
];

function initSupabase() {
  if (typeof supabase !== 'undefined' && supabase.createClient) {
    try {
      supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
      console.log("⚡ Supabase Client initialized for project: wbyamomabfdvcygjvsvp");
      seedSupabaseData();
      return true;
    } catch (err) {
      console.warn("Supabase initialization warning:", err);
    }
  }
  return false;
}

// Attempt auto-seeding users and complaints data
async function seedSupabaseData() {
  if (!supabaseClient) return;

  try {
    // Seed users table if exists
    const { data: usersData, error: usersErr } = await supabaseClient.from('users').select('*');
    if (!usersErr && usersData.length === 0) {
      await supabaseClient.from('users').insert(SUPABASE_USERS);
      console.log("⚡ Supabase seeded with 2 users: Jordan Hayes & Elena Rostova");
    }

    // Seed complaints table if empty
    const { data: compData, error: compErr } = await supabaseClient.from('complaints').select('*');
    if (!compErr && compData.length === 0 && typeof INITIAL_MOCK_DATA !== 'undefined') {
      await supabaseClient.from('complaints').insert(INITIAL_MOCK_DATA.complaints);
      console.log("⚡ Supabase seeded with initial complaints data!");
    }
  } catch (e) {
    console.log("Supabase seed status check:", e);
  }
}

// SQL DDL Schema string for Supabase Dashboard SQL Editor
const SUPABASE_SQL_SCHEMA = `-- ==========================================================================
-- SMART CAMPUS PORTAL SUPABASE SCHEMA & SEED SCRIPT
-- Copy & paste into Supabase SQL Editor: https://supabase.com/dashboard/project/wbyamomabfdvcygjvsvp/sql
-- ==========================================================================

-- 1. Create Users Table
CREATE TABLE IF NOT EXISTS public.users (
  id TEXT PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  role TEXT NOT NULL,
  student_id TEXT,
  staff_id TEXT,
  department TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Create Complaints Table
CREATE TABLE IF NOT EXISTS public.complaints (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  department TEXT NOT NULL,
  priority TEXT NOT NULL,
  status TEXT NOT NULL,
  studentName TEXT,
  studentId TEXT,
  submittedDate TEXT,
  assignedStaff TEXT,
  description TEXT,
  attachments JSONB,
  timeline JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.complaints ENABLE ROW LEVEL SECURITY;

-- Allow Public Access Policies
CREATE POLICY "Allow public read users" ON public.users FOR SELECT USING (true);
CREATE POLICY "Allow public insert users" ON public.users FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public read complaints" ON public.complaints FOR SELECT USING (true);
CREATE POLICY "Allow public insert complaints" ON public.complaints FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public update complaints" ON public.complaints FOR UPDATE USING (true);

-- 3. Insert 2 Pre-configured Users
INSERT INTO public.users (id, email, name, role, student_id, department)
VALUES ('usr-001', 'jordan.hayes@campus.edu', 'Jordan Hayes', 'student', 'STU-2024-8841', 'Computer Science & Engineering')
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.users (id, email, name, role, staff_id, department)
VALUES ('usr-002', 'elena.rostova@campus.edu', 'Elena Rostova', 'staff', 'STF-2022-4109', 'Electrical & HVAC Maintenance')
ON CONFLICT (id) DO NOTHING;

-- 4. Insert Initial Sample Complaints
INSERT INTO public.complaints (id, title, category, department, priority, status, studentName, studentId, submittedDate, assignedStaff, description)
VALUES 
('CMP-9042', 'Hostel Block B - Hot Water Heater Failure', 'Hostel & Housing', 'Hostel & Housing Services', 'High', 'Investigating', 'Jordan Hayes', 'STU-2024-8841', '2026-07-21 09:30 AM', 'Elena Rostova', 'The primary solar water heater unit on 3rd floor Block B is leaking.'),
('CMP-9041', 'Main Library 2nd Floor High Latency & Dropouts', 'IT & Wi-Fi', 'IT Infrastructure & Wi-Fi', 'Medium', 'Pending', 'Sophia Martinez', 'STU-2024-5120', '2026-07-21 08:15 AM', 'Alex Mercer', 'Wireless Access Point AP-LIB-04 drops connections every 10 minutes.')
ON CONFLICT (id) DO NOTHING;
`;

// Initialize
initSupabase();
