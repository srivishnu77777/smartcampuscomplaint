/* ==========================================================================
   APP CONTROLLER - Router, View Renderer, State Management & Event Handlers
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  App.init();
});

const App = {
  currentView: 'landing',
  currentRole: 'student', // 'student' | 'staff' | 'admin'
  uploadedFiles: [],

  init() {
    this.currentRole = StorageManager.getActiveRole();
    this.bindEvents();
    this.renderRoleSwitcher();
    this.navigate('landing');
  },

  bindEvents() {
    // Global Role Switcher Buttons
    document.querySelectorAll('.role-tab-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const role = e.currentTarget.dataset.role;
        this.setRole(role);
      });
    });

    // Sidebar navigation clicks
    document.addEventListener('click', (e) => {
      const navLink = e.target.closest('[data-view]');
      if (navLink) {
        e.preventDefault();
        const view = navLink.dataset.view;
        this.navigate(view);
      }
    });

    // Form Submissions
    const newComplaintForm = document.getElementById('form-new-complaint');
    if (newComplaintForm) {
      newComplaintForm.addEventListener('submit', (e) => this.handleNewComplaintSubmit(e));
    }

    const updateStatusForm = document.getElementById('form-update-status');
    if (updateStatusForm) {
      updateStatusForm.addEventListener('submit', (e) => this.handleUpdateStatusSubmit(e));
    }

    // Drag and Drop Uploader
    const dropZone = document.getElementById('drag-drop-zone');
    const fileInput = document.getElementById('complaint-file-input');
    if (dropZone && fileInput) {
      dropZone.addEventListener('click', () => fileInput.click());
      dropZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropZone.classList.add('dragover');
      });
      dropZone.addEventListener('dragleave', () => dropZone.classList.remove('dragover'));
      dropZone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropZone.classList.remove('dragover');
        if (e.dataTransfer.files.length) {
          this.handleFiles(e.dataTransfer.files);
        }
      });
      fileInput.addEventListener('change', (e) => {
        if (e.target.files.length) {
          this.handleFiles(e.target.files);
        }
      });
    }

    // Search and Table Filters
    const searchInput = document.getElementById('table-search-input');
    if (searchInput) {
      searchInput.addEventListener('input', () => this.renderCurrentTable());
    }
    const filterStatus = document.getElementById('filter-status-select');
    if (filterStatus) {
      filterStatus.addEventListener('change', () => this.renderCurrentTable());
    }
  },

  setRole(role) {
    this.currentRole = role;
    StorageManager.setActiveRole(role);
    this.renderRoleSwitcher();
    UI.showToast(`Switched perspective to ${role.toUpperCase()}`, 'info');

    // Auto-navigate to appropriate role dashboard if in dashboard mode
    if (['student-dashboard', 'staff-dashboard', 'admin-dashboard'].includes(this.currentView)) {
      this.navigate(`${role}-dashboard`);
    }
  },

  renderRoleSwitcher() {
    document.querySelectorAll('.role-tab-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.role === this.currentRole);
    });
  },

  navigate(viewName) {
    this.currentView = viewName;
    
    // Hide all view containers
    document.querySelectorAll('.view-container').forEach(el => el.classList.add('hidden'));

    // Show active view container
    const targetEl = document.getElementById(`view-${viewName}`);
    if (targetEl) {
      targetEl.classList.remove('hidden');
      targetEl.classList.add('animate-fade-in');
    }

    // Toggle app shell sidebar vs landing layout
    const appShell = document.getElementById('app-shell');
    const landingView = document.getElementById('view-landing');
    const authView = document.getElementById('view-login');
    const regView = document.getElementById('view-register');

    if (viewName === 'landing' || viewName === 'login' || viewName === 'register') {
      if (appShell) appShell.style.display = 'none';
      if (landingView) landingView.style.display = viewName === 'landing' ? 'block' : 'none';
      if (authView) authView.style.display = viewName === 'login' ? 'block' : 'none';
      if (regView) regView.style.display = viewName === 'register' ? 'block' : 'none';
    } else {
      if (landingView) landingView.style.display = 'none';
      if (authView) authView.style.display = 'none';
      if (regView) regView.style.display = 'none';
      if (appShell) appShell.style.display = 'flex';

      // Highlight Active Nav Link in Sidebar
      document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.toggle('active', link.dataset.view === viewName);
      });

      // View-specific initializations
      if (viewName === 'student-dashboard') {
        this.renderStudentDashboard();
        DashboardCharts.initStudentCharts();
      } else if (viewName === 'staff-dashboard') {
        this.renderStaffDashboard();
        DashboardCharts.initStaffCharts();
      } else if (viewName === 'admin-dashboard') {
        this.renderAdminDashboard();
        DashboardCharts.initAdminCharts();
      } else if (viewName === 'new-complaint') {
        this.resetComplaintForm();
      } else if (viewName === 'profile') {
        this.renderProfileView();
      }
    }

    window.scrollTo(0, 0);
  },

  renderStudentDashboard() {
    const complaints = StorageManager.getComplaints();
    const total = complaints.length;
    const pending = complaints.filter(c => c.status === 'Pending' || c.status === 'Investigating').length;
    const resolved = complaints.filter(c => c.status === 'Resolved').length;
    const rejected = complaints.filter(c => c.status === 'Rejected').length;

    document.getElementById('kpi-student-total').textContent = total;
    document.getElementById('kpi-student-pending').textContent = pending;
    document.getElementById('kpi-student-resolved').textContent = resolved;
    document.getElementById('kpi-student-rejected').textContent = rejected;

    this.renderCurrentTable();
  },

  renderStaffDashboard() {
    const complaints = StorageManager.getComplaints();
    const assigned = complaints.filter(c => c.assignedStaff === 'Elena Rostova' || c.assignedStaff === 'Alex Mercer');
    
    document.getElementById('kpi-staff-assigned').textContent = assigned.length;
    document.getElementById('kpi-staff-pending').textContent = assigned.filter(c => c.status !== 'Resolved').length;
    document.getElementById('kpi-staff-resolved').textContent = assigned.filter(c => c.status === 'Resolved').length;

    this.renderCurrentTable();
  },

  renderAdminDashboard() {
    const complaints = StorageManager.getComplaints();
    document.getElementById('kpi-admin-total').textContent = complaints.length;
    document.getElementById('kpi-admin-resolved').textContent = "96.4%";
    document.getElementById('kpi-admin-users').textContent = "8,450";
    document.getElementById('kpi-admin-depts').textContent = "12";

    this.renderCurrentTable();
  },

  renderCurrentTable() {
    const complaints = StorageManager.getComplaints();
    const searchVal = (document.getElementById('table-search-input')?.value || '').toLowerCase();
    const statusVal = document.getElementById('filter-status-select')?.value || 'all';

    let filtered = complaints.filter(item => {
      const matchSearch = item.title.toLowerCase().includes(searchVal) ||
                          item.id.toLowerCase().includes(searchVal) ||
                          item.category.toLowerCase().includes(searchVal) ||
                          item.department.toLowerCase().includes(searchVal);
      const matchStatus = statusVal === 'all' || item.status.toLowerCase() === statusVal.toLowerCase();
      return matchSearch && matchStatus;
    });

    const tbody = document.getElementById('complaints-table-body');
    if (!tbody) return;

    tbody.innerHTML = '';
    if (!filtered.length) {
      tbody.innerHTML = `<tr><td colspan="6" style="text-align:center; color: var(--text-dim); padding: 32px;">No matching complaints found.</td></tr>`;
      return;
    }

    filtered.forEach(c => {
      const tr = document.createElement('tr');
      
      let badgeClass = 'badge-pending';
      if (c.status === 'Resolved') badgeClass = 'badge-resolved';
      if (c.status === 'Rejected') badgeClass = 'badge-rejected';
      if (c.status === 'Investigating') badgeClass = 'badge-investigating';

      tr.innerHTML = `
        <td><strong style="color: var(--accent);">${c.id}</strong></td>
        <td>
          <div style="font-weight: 600; color: var(--text-main);">${c.title}</div>
          <div style="font-size: 0.78rem; color: var(--text-dim);">${c.category} &bull; ${c.submittedDate}</div>
        </td>
        <td>${c.department}</td>
        <td><span class="badge ${badgeClass}"><span class="badge-dot"></span>${c.status}</span></td>
        <td><span style="font-size: 0.8rem; padding: 2px 8px; border-radius: 4px; background: rgba(255,255,255,0.06);">${c.priority}</span></td>
        <td>
          <button class="btn btn-glass btn-sm" onclick="App.openDetailModal('${c.id}')">View</button>
          ${this.currentRole !== 'student' ? `<button class="btn btn-primary btn-sm" onclick="App.openUpdateModal('${c.id}')" style="margin-left: 6px;">Update</button>` : ''}
        </td>
      `;
      tbody.appendChild(tr);
    });
  },

  handleFiles(files) {
    Array.from(files).forEach(file => {
      this.uploadedFiles.push(file);
    });
    this.renderUploadedFiles();
    UI.showToast(`Attached ${files.length} file(s)`, 'info');
  },

  renderUploadedFiles() {
    const listEl = document.getElementById('uploaded-files-list');
    if (!listEl) return;
    listEl.innerHTML = '';
    this.uploadedFiles.forEach((file, index) => {
      const chip = document.createElement('div');
      chip.className = 'file-chip';
      chip.innerHTML = `
        <span>📄 ${file.name} (${(file.size / 1024).toFixed(1)} KB)</span>
        <span class="remove-btn" onclick="App.removeFile(${index})">&times;</span>
      `;
      listEl.appendChild(chip);
    });
  },

  removeFile(index) {
    this.uploadedFiles.splice(index, 1);
    this.renderUploadedFiles();
  },

  resetComplaintForm() {
    const form = document.getElementById('form-new-complaint');
    if (form) form.reset();
    this.uploadedFiles = [];
    this.renderUploadedFiles();
  },

  handleNewComplaintSubmit(e) {
    e.preventDefault();
    const title = document.getElementById('complaint-title').value;
    const category = document.getElementById('complaint-category').value;
    const department = document.getElementById('complaint-department').value;
    const priority = document.getElementById('complaint-priority').value;
    const description = document.getElementById('complaint-description').value;

    const newId = "CMP-" + Math.floor(1000 + Math.random() * 9000);
    const newEntry = {
      id: newId,
      title,
      category,
      department,
      priority,
      status: "Pending",
      studentName: "Jordan Hayes (Student)",
      studentId: "STU-2024-8841",
      submittedDate: "Just now",
      assignedStaff: "Auto-Routing (AI)",
      description,
      attachments: this.uploadedFiles.map(f => f.name),
      timeline: [
        { title: "Complaint Logged", timestamp: "Just now", note: "Logged via Smart Campus Portal" }
      ]
    };

    StorageManager.addComplaint(newEntry);
    StorageManager.addNotification("New Complaint Registered", `Complaint ${newId} submitted for ${department}`);

    UI.showToast(`Complaint ${newId} registered successfully!`, 'success');
    this.navigate('student-dashboard');
  },

  openDetailModal(id) {
    const complaints = StorageManager.getComplaints();
    const item = complaints.find(c => c.id === id);
    if (!item) return;

    document.getElementById('detail-modal-id').textContent = item.id;
    document.getElementById('detail-modal-title').textContent = item.title;
    document.getElementById('detail-modal-dept').textContent = item.department;
    document.getElementById('detail-modal-category').textContent = item.category;
    document.getElementById('detail-modal-status').textContent = item.status;
    document.getElementById('detail-modal-desc').textContent = item.description;

    const timelineContainer = document.getElementById('detail-modal-timeline');
    if (timelineContainer && item.timeline) {
      timelineContainer.innerHTML = item.timeline.map(t => `
        <div class="timeline-item">
          <div class="timeline-dot"></div>
          <strong style="font-size: 0.88rem; color: var(--text-main);">${t.title}</strong>
          <span style="font-size: 0.75rem; color: var(--text-dim);">${t.timestamp}</span>
          <p style="font-size: 0.82rem; color: var(--text-muted); margin-top: 2px;">${t.note}</p>
        </div>
      `).join('');
    }

    UI.openModal('modal-complaint-detail');
  },

  openUpdateModal(id) {
    const complaints = StorageManager.getComplaints();
    const item = complaints.find(c => c.id === id);
    if (!item) return;

    document.getElementById('update-modal-complaint-id').value = item.id;
    document.getElementById('update-modal-status-select').value = item.status;
    UI.openModal('modal-update-status');
  },

  handleUpdateStatusSubmit(e) {
    e.preventDefault();
    const id = document.getElementById('update-modal-complaint-id').value;
    const newStatus = document.getElementById('update-modal-status-select').value;
    const note = document.getElementById('update-modal-note').value;

    StorageManager.updateComplaintStatus(id, newStatus, note, "Elena Rostova");
    StorageManager.addNotification("Complaint Status Updated", `${id} marked as '${newStatus}'`);

    UI.closeModal('modal-update-status');
    UI.showToast(`Updated ${id} status to ${newStatus}`, 'success');
    this.renderCurrentTable();
  },

  renderProfileView() {
    // Populate Profile view placeholders
    document.getElementById('profile-name-heading').textContent = "Jordan Hayes";
    document.getElementById('profile-role-badge').textContent = this.currentRole.toUpperCase();
  }
};
