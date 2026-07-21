/* ==========================================================================
   STORAGE CONTROLLER - LocalStorage Persistence Wrapper
   ========================================================================== */

const STORAGE_KEY_COMPLAINTS = "smart_campus_complaints_v1";
const STORAGE_KEY_ROLE = "smart_campus_active_role_v1";
const STORAGE_KEY_NOTIFS = "smart_campus_notifications_v1";

const StorageManager = {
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

  addComplaint(newComplaint) {
    const list = this.getComplaints();
    list.unshift(newComplaint);
    this.saveComplaints(list);
    return list;
  },

  updateComplaintStatus(id, newStatus, note, staffName) {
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
    notifs.unshift({
      id: "nt-" + Date.now(),
      title,
      message,
      time: "Just now",
      unread: true
    });
    localStorage.setItem(STORAGE_KEY_NOTIFS, JSON.stringify(notifs));
    return notifs;
  }
};
