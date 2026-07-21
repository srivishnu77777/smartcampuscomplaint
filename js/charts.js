/* ==========================================================================
   CHARTS CONTROLLER - Dark Neon Glowing Graphics (Chart.js Integration)
   ========================================================================== */

const DashboardCharts = {
  instances: {},

  initStudentCharts() {
    this.destroyCharts();

    // 1. Monthly Complaints Trend Chart
    const monthlyCtx = document.getElementById('chart-student-monthly');
    if (monthlyCtx) {
      const ctx = monthlyCtx.getContext('2d');
      const gradient = ctx.createLinearGradient(0, 0, 0, 300);
      gradient.addColorStop(0, 'rgba(124, 58, 237, 0.45)');
      gradient.addColorStop(1, 'rgba(124, 58, 237, 0.0)');

      this.instances.studentMonthly = new Chart(monthlyCtx, {
        type: 'line',
        data: {
          labels: ['Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
          datasets: [{
            label: 'Complaints Logged',
            data: [12, 19, 15, 24, 18, 28],
            borderColor: '#A855F7',
            borderWidth: 3,
            backgroundColor: gradient,
            fill: true,
            tension: 0.4,
            pointBackgroundColor: '#7C3AED',
            pointBorderColor: '#FFF',
            pointRadius: 5
          }]
        },
        options: this.getCommonOptions()
      });
    }

    // 2. Category Distribution Donut
    const catCtx = document.getElementById('chart-student-category');
    if (catCtx) {
      this.instances.studentCategory = new Chart(catCtx, {
        type: 'doughnut',
        data: {
          labels: ['Hostel', 'IT & Wi-Fi', 'Academic Labs', 'Cafeteria', 'HVAC'],
          datasets: [{
            data: [35, 25, 18, 12, 10],
            backgroundColor: ['#7C3AED', '#A855F7', '#38BDF8', '#F59E0B', '#EF4444'],
            borderWidth: 2,
            borderColor: '#121217'
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { position: 'bottom', labels: { color: '#94A3B8', font: { family: 'DM Sans' } } }
          },
          cutout: '70%'
        }
      });
    }
  },

  initStaffCharts() {
    this.destroyCharts();

    const staffVelCtx = document.getElementById('chart-staff-velocity');
    if (staffVelCtx) {
      const ctx = staffVelCtx.getContext('2d');
      this.instances.staffVelocity = new Chart(staffVelCtx, {
        type: 'bar',
        data: {
          labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
          datasets: [
            {
              label: 'Resolved Tasks',
              data: [8, 12, 15, 10, 14, 9, 6],
              backgroundColor: '#10B981',
              borderRadius: 6
            },
            {
              label: 'Pending Tasks',
              data: [3, 4, 2, 5, 3, 2, 1],
              backgroundColor: '#F59E0B',
              borderRadius: 6
            }
          ]
        },
        options: this.getCommonOptions()
      });
    }
  },

  initAdminCharts() {
    this.destroyCharts();

    // Admin Trend Line Chart
    const adminTrendCtx = document.getElementById('chart-admin-trends');
    if (adminTrendCtx) {
      const ctx = adminTrendCtx.getContext('2d');
      const g1 = ctx.createLinearGradient(0, 0, 0, 300);
      g1.addColorStop(0, 'rgba(56, 189, 248, 0.4)');
      g1.addColorStop(1, 'rgba(56, 189, 248, 0.0)');

      this.instances.adminTrends = new Chart(adminTrendCtx, {
        type: 'line',
        data: {
          labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
          datasets: [
            {
              label: 'Total Received',
              data: [340, 420, 380, 480],
              borderColor: '#38BDF8',
              backgroundColor: g1,
              fill: true,
              tension: 0.4
            },
            {
              label: 'Successfully Resolved',
              data: [320, 400, 370, 465],
              borderColor: '#10B981',
              borderDash: [5, 5],
              tension: 0.4
            }
          ]
        },
        options: this.getCommonOptions()
      });
    }

    // Admin Department Heatmap Bar Chart
    const deptCtx = document.getElementById('chart-admin-departments');
    if (deptCtx) {
      this.instances.adminDepts = new Chart(deptCtx, {
        type: 'bar',
        data: {
          labels: ['Hostel', 'IT', 'Academic', 'Cafeteria', 'Security', 'Electrical'],
          datasets: [{
            label: 'Resolution Rate %',
            data: [98, 94, 96, 99, 97, 92],
            backgroundColor: ['#7C3AED', '#A855F7', '#C084FC', '#38BDF8', '#10B981', '#F59E0B'],
            borderRadius: 8
          }]
        },
        options: this.getCommonOptions()
      });
    }
  },

  destroyCharts() {
    Object.keys(this.instances).forEach(key => {
      if (this.instances[key]) {
        this.instances[key].destroy();
        delete this.instances[key];
      }
    });
  },

  getCommonOptions() {
    return {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          labels: { color: '#94A3B8', font: { family: 'DM Sans', size: 12 } }
        }
      },
      scales: {
        x: {
          grid: { color: 'rgba(255, 255, 255, 0.05)' },
          ticks: { color: '#64748B', font: { family: 'DM Sans' } }
        },
        y: {
          grid: { color: 'rgba(255, 255, 255, 0.05)' },
          ticks: { color: '#64748B', font: { family: 'DM Sans' } }
        }
      }
    };
  }
};
