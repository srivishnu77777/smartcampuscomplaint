/* ==========================================================================
   STORAGE CONTROLLER - Supabase Cloud Sync & LocalStorage Fallback
   ========================================================================== */

const STORAGE_KEY_COMPLAINTS = "smart_campus_complaints_v1";
const STORAGE_KEY_ROLE = "smart_campus_active_role_v1";
const STORAGE_KEY_NOTIFS = "smart_campus_notifications_v1";

const StorageManager = {
  // Sync complaints asynchronously with Supabase
  async syncFromSupabase() {
    if (!supabaseClient) return null;
    try {
      const { data, error } = await supabaseClient
        .from('complaints')
        .select('*')
        .order('id', { ascending: false });

      if (!error && data && data.length > 0) {
        this.saveComplaints(data);
        return data;
      }
    } catch (e) {
      console.warn("Supabase fetch error, fallback to local:", e);
    }
    return null;
  },

  getComplaints() {
    const data = localStorage.getItem(STORAGE_KEY_COMPLAINTS);
    if (!data) {
      this.saveComplaints(INITIAL_MOCK_DATA.complaints);
      return INITIAL_MOCK_DATA.complaints;
    }
    try {
      return JSON.parse(data);
    } catch (e) {
      return INITIAL_MOCK_DATA.complaints;
    }
  },

  saveComplaints(complaints) {
    localStorage.setItem(STORAGE_KEY_COMPLAINTS, JSON.stringify(complaints));
  },

  async addComplaint(newComplaint) {
    const list = this.getComplaints();
    list.unshift(newComplaint);
    this.saveComplaints(list);

    // Async push to Supabase
    if (supabaseClient) {
      try {
        await supabaseClient.from('complaints').insert([newComplaint]);
        console.log("⚡ Complaint synced to Supabase:", newComplaint.id);
      } catch (err) {
        console.warn("Supabase insert notice:", err);
      }
    }

    return list;
  },

  async updateComplaintStatus(id, newStatus, note, staffName) {
    const list = this.getComplaints();
    const item = list.find(c => c.id === id);
    if (item) {
      item.status = newStatus;
      if (staffName) item.assignedStaff = staffName;
      if (!item.timeline) item.timeline = [];
      item.timeline.unshift({
        title: `Status updated to ${newStatus}`,
        timestamp: "Just now",
        note: note || `Updated by ${staffName || "Staff Manager"}`
      });
      this.saveComplaints(list);

      // Async update in Supabase
      if (supabaseClient) {
        try {
          await supabaseClient
            .from('complaints')
            .update({ status: newStatus, assignedStaff: item.assignedStaff, timeline: item.timeline })
            .eq('id', id);
          console.log("⚡ Status update synced to Supabase for:", id);
        } catch (err) {
          console.warn("Supabase update notice:", err);
        }
      }
    }
    return list;
  },

  getActiveRole() {
    return localStorage.getItem(STORAGE_KEY_ROLE) || "student";
  },

  setActiveRole(role) {
    localStorage.setItem(STORAGE_KEY_ROLE, role);
  },

  getNotifications() {
    const data = localStorage.getItem(STORAGE_KEY_NOTIFS);
    if (!data) return INITIAL_MOCK_DATA.notifications;
    try {
      return JSON.parse(data);
    } catch (e) {
      return INITIAL_MOCK_DATA.notifications;
    }
  },

  addNotification(title, message) {
    const notifs = this.getNotifications();
    const notifItem = {
      id: "nt-" + Date.now(),
      title,
      message,
      time: "Just now",
      unread: true
    };
    notifs.unshift(notifItem);
    localStorage.setItem(STORAGE_KEY_NOTIFS, JSON.stringify(notifs));

    if (supabaseClient) {
      try {
        supabaseClient.from('notifications').insert([notifItem]).then();
      } catch (err) {}
    }

    return notifs;
  }
};
