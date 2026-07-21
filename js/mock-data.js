/* ==========================================================================
   SMART CAMPUS PORTAL - SEED & MOCK DATA SYSTEM
   ========================================================================== */

const INITIAL_MOCK_DATA = {
  stats: {
    totalComplaints: 1420,
    resolvedRate: "96.4%",
    activeUsers: 8450,
    departments: 12,
    avgResolutionHours: 4.2
  },

  departments: [
    { id: "dept-1", name: "Hostel & Housing Services", head: "Dr. Evelyn Reed", staffCount: 14 },
    { id: "dept-2", name: "IT Infrastructure & Wi-Fi", head: "Prof. Alan Vance", staffCount: 18 },
    { id: "dept-3", name: "Academic & Lab Facilities", head: "Dr. Sarah Chen", staffCount: 10 },
    { id: "dept-4", name: "Cafeteria & Dining Services", head: "Chef Marcus Vance", staffCount: 8 },
    { id: "dept-5", name: "Campus Security & Access", head: "Officer James Sterling", staffCount: 22 },
    { id: "dept-6", name: "Electrical & HVAC Maintenance", head: "Eng. David Miller", staffCount: 16 }
  ],

  staffMembers: [
    { id: "st-101", name: "Alex Mercer", department: "IT Infrastructure & Wi-Fi", role: "Senior Network Engineer", resolvedCount: 142, avatar: "AM" },
    { id: "st-102", name: "Elena Rostova", department: "Hostel & Housing Services", role: "Facilities Manager", resolvedCount: 98, avatar: "ER" },
    { id: "st-103", name: "Marcus Brody", department: "Electrical & HVAC Maintenance", role: "Chief Electrician", resolvedCount: 185, avatar: "MB" },
    { id: "st-104", name: "Priya Sharma", department: "Academic & Lab Facilities", role: "Lab Supervisor", resolvedCount: 76, avatar: "PS" }
  ],

  complaints: [
    {
      id: "CMP-9042",
      title: "Hostel Block B - Hot Water Heater Failure",
      category: "Hostel & Housing",
      department: "Hostel & Housing Services",
      priority: "High",
      status: "Investigating",
      studentName: "Jordan Hayes",
      studentId: "STU-2024-8841",
      submittedDate: "2026-07-21 09:30 AM",
      assignedStaff: "Elena Rostova",
      description: "The primary solar water heater unit on 3rd floor Block B is leaking and not providing hot water during morning hours.",
      attachments: ["heater_sensor_log.jpg"],
      timeline: [
        { title: "Complaint Logged", timestamp: "Today at 09:30 AM", note: "Submitted via Smart Student App with AI priority score 85%" },
        { title: "Department Assigned", timestamp: "Today at 09:45 AM", note: "Routed to Hostel & Housing Services automatically" },
        { title: "Staff Assigned", timestamp: "Today at 10:15 AM", note: "Assigned to Elena Rostova (Facilities Manager)" }
      ]
    },
    {
      id: "CMP-9041",
      title: "Main Library 2nd Floor High Latency & Dropouts",
      category: "IT & Wi-Fi",
      department: "IT Infrastructure & Wi-Fi",
      priority: "Medium",
      status: "Pending",
      studentName: "Sophia Martinez",
      studentId: "STU-2024-5120",
      submittedDate: "2026-07-21 08:15 AM",
      assignedStaff: "Alex Mercer",
      description: "Wireless Access Point AP-LIB-04 drops connections every 10 minutes under heavy load.",
      attachments: ["ping_diagnostics.png"],
      timeline: [
        { title: "Complaint Logged", timestamp: "Today at 08:15 AM", note: "Submitted via Web Portal" },
        { title: "Staff Assigned", timestamp: "Today at 08:30 AM", note: "Assigned to Alex Mercer" }
      ]
    },
    {
      id: "CMP-9038",
      title: "Chemistry Lab 3 - Exhaust Fume Hood Fan Noise",
      category: "Academic & Labs",
      department: "Academic & Lab Facilities",
      priority: "Urgent",
      status: "Resolved",
      studentName: "Liam Vance",
      studentId: "STU-2023-1102",
      submittedDate: "2026-07-20 02:40 PM",
      assignedStaff: "Priya Sharma",
      description: "Fume hood fan #2 was producing abnormal metallic screeching noises.",
      attachments: ["fan_blade_inspection.jpg"],
      timeline: [
        { title: "Complaint Logged", timestamp: "Jul 20 at 02:40 PM", note: "Logged as High Priority" },
        { title: "Technician Dispatched", timestamp: "Jul 20 at 03:15 PM", note: "Priya Sharma inspected motor bearing" },
        { title: "Issue Resolved", timestamp: "Jul 20 at 05:20 PM", note: "Replaced worn out belt and lubricated bearings. Verified air velocity." }
      ]
    },
    {
      id: "CMP-9035",
      title: "Cafeteria South Wing Water Dispenser Filter Alert",
      category: "Sanitation & Dining",
      department: "Cafeteria & Dining Services",
      priority: "Low",
      status: "Resolved",
      studentName: "Emily Zhao",
      studentId: "STU-2024-9912",
      submittedDate: "2026-07-19 11:20 AM",
      assignedStaff: "Chef Marcus Vance",
      description: "Filter replacement indicator light glowing red on the UV water station.",
      attachments: [],
      timeline: [
        { title: "Complaint Logged", timestamp: "Jul 19 at 11:20 AM", note: "Logged via Portal" },
        { title: "Issue Resolved", timestamp: "Jul 19 at 01:10 PM", note: "Filter unit replaced with certified 0.2 micron cartridge." }
      ]
    },
    {
      id: "CMP-9030",
      title: "Lecture Hall A Air Conditioning Cooling Fault",
      category: "HVAC & Electrical",
      department: "Electrical & HVAC Maintenance",
      priority: "High",
      status: "Investigating",
      studentName: "Lucas Wright",
      studentId: "STU-2023-4019",
      submittedDate: "2026-07-19 09:00 AM",
      assignedStaff: "Marcus Brody",
      description: "Room temperature exceeded 28°C during morning computer science lecture.",
      attachments: ["thermostat_temp.jpg"],
      timeline: [
        { title: "Complaint Logged", timestamp: "Jul 19 at 09:00 AM", note: "Auto-escalated due to classroom impact" },
        { title: "Work Order Created", timestamp: "Jul 19 at 09:30 AM", note: "Marcus Brody inspecting compressor lines" }
      ]
    }
  ],

  notifications: [
    { id: "nt-1", title: "Complaint CMP-9042 Status Updated", message: "Elena Rostova marked status as 'Investigating'", time: "10 mins ago", unread: true },
    { id: "nt-2", title: "AI Department Routing Complete", message: "Complaint CMP-9041 routed to IT Infrastructure", time: "1 hour ago", unread: true },
    { id: "nt-3", title: "System Maintenance Notice", message: "Smart Campus AI database optimized successfully", time: "3 hours ago", unread: false }
  ],

  users: [
    {
      id: "usr-001",
      email: "jordan.hayes@campus.edu",
      name: "Jordan Hayes",
      role: "student",
      studentId: "STU-2024-8841",
      department: "Computer Science & Engineering",
      avatar: "JH"
    },
    {
      id: "usr-002",
      email: "elena.rostova@campus.edu",
      name: "Elena Rostova",
      role: "staff",
      staffId: "STF-2022-4109",
      department: "Electrical & HVAC Maintenance",
      avatar: "ER"
    }
  ]
};
