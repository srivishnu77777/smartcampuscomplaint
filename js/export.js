/* ==========================================================================
   EXPORT MANAGER - CSV / Excel & PDF Generator
   ========================================================================== */

const ExportManager = {
  exportToCSV(filename = 'Smart_Campus_Complaints_Report.csv') {
    const complaints = StorageManager.getComplaints();
    if (!complaints || !complaints.length) {
      UI.showToast("No data available to export", "error");
      return;
    }

    const headers = ["ID", "Title", "Category", "Department", "Priority", "Status", "Student Name", "Date"];
    const rows = complaints.map(c => [
      c.id,
      `"${c.title.replace(/"/g, '""')}"`,
      c.category,
      c.department,
      c.priority,
      c.status,
      c.studentName,
      c.submittedDate
    ]);

    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...rows.map(e => e.join(","))].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    UI.showToast("CSV report exported successfully!", "success");
  },

  exportToPDF() {
    UI.showToast("Generating PDF analytics report...", "info");
    setTimeout(() => {
      window.print();
    }, 800);
  }
};
