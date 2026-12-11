
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';


interface Employee {
  id: string;
  name: string;
  email: string;
  designation: string;
  department: string;
  experience: number;
  joiningDate: string;
  status: 'Active' | 'Inactive';
}

interface ExportSelection {
  attendance: boolean;
  leaves: boolean;
  tasks: boolean;
  pendingTasks: boolean;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class Dashboard implements OnInit {

  employees: Employee[] = [];

  totalEmployees = 0;
  activeEmployees = 0;
  inactiveEmployees = 0;
  departmentCount = 0;

  // Export Modal
  showExportModal = false;

  selectedReports: ExportSelection = {
    attendance: false,
    leaves: false,
    tasks: false,
    pendingTasks: false
  };

  ngOnInit(): void {
    this.loadDashboardData();
  }

  // Dashboard Data
  loadDashboardData(): void {

    const data = localStorage.getItem('employees');

    if (data) {
      try {
        const parsedData = JSON.parse(data);

        this.employees = Array.isArray(parsedData)
          ? parsedData
          : [];

      } catch {
        this.employees = [];
      }
    } else {
      this.employees = [];
    }

    this.totalEmployees = this.employees.length;

    this.activeEmployees = this.employees.filter(
      employee => employee.status === 'Active'
    ).length;

    this.inactiveEmployees = this.employees.filter(
      employee => employee.status === 'Inactive'
    ).length;

    this.departmentCount = new Set(
      this.employees.map(employee => employee.department)
    ).size;
  }

  // Open Modal
  openExportModal(): void {
    this.showExportModal = true;
  }

  // Close Modal
  closeExportModal(): void {
    this.showExportModal = false;
  }

  // Select All Reports
  toggleAllReports(event: Event): void {

    const checked = (event.target as HTMLInputElement).checked;

    this.selectedReports = {
      attendance: checked,
      leaves: checked,
      tasks: checked,
      pendingTasks: checked
    };
  }

  // Check whether all reports are selected
  get allReportsSelected(): boolean {

    return Object.values(this.selectedReports)
      .every(value => value);
  }

  // Number of selected reports
  get selectedCount(): number {

    return Object.values(this.selectedReports)
      .filter(Boolean).length;
  }

  // Export Selected Reports
  exportSelectedReports(): void {

    let exported = 0;

    if (this.selectedReports.attendance) {
      exported += this.exportReport(
        'attendance',
        'Employee_Attendance'
      );
    }

    if (this.selectedReports.leaves) {
      exported += this.exportReport(
        'leaveRequests',
        'Employee_Leave_Requests'
      );
    }

    if (this.selectedReports.tasks) {
      exported += this.exportReport(
        'tasks',
        'Employee_Tasks'
      );
    }

    if (this.selectedReports.pendingTasks) {

      const tasks = this.getStoredData('tasks');

      const pendingTasks = tasks.filter(task =>
        String(task['status'] ?? '')
          .toLowerCase() === 'pending'
      );

      exported += this.downloadCSV(
        pendingTasks,
        'Pending_Tasks'
      );
    }

    if (exported === 0) {
      alert(
        'No data available for the selected reports. Please check your saved records.'
      );
      return;
    }

    this.closeExportModal();

    alert('Your selected reports have been downloaded successfully!');
  }

  // Read Local Storage
  private getStoredData(key: string): Record<string, any>[] {

    const data = localStorage.getItem(key);

    if (!data) {
      return [];
    }

    try {
      const parsed = JSON.parse(data);

      return Array.isArray(parsed) ? parsed : [];

    } catch {
      return [];
    }
  }

  // Export Individual Report
  private exportReport(
    storageKey: string,
    fileName: string
  ): number {

    const data = this.getStoredData(storageKey);

    return this.downloadCSV(data, fileName);
  }

  // Download CSV
  private downloadCSV(
    data: Record<string, any>[],
    fileName: string
  ): number {

    if (data.length === 0) {
      return 0;
    }

    const headers = Array.from(
      new Set(data.flatMap(row => Object.keys(row)))
    );

    const escapeCSV = (value: any): string => {

      const text = value == null ? '' :
        typeof value === 'object'
          ? JSON.stringify(value)
          : String(value);

      return `"${text.replace(/"/g, '""')}"`;
    };

    const csvRows = [
      headers.map(escapeCSV).join(','),

      ...data.map(row =>
        headers.map(header =>
          escapeCSV(row[header])
        ).join(',')
      )
    ];

    const csvContent = '\uFEFF' + csvRows.join('\r\n');

    const blob = new Blob(
      [csvContent],
      { type: 'text/csv;charset=utf-8;' }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement('a');

    link.href = url;
    link.download = `${fileName}.csv`;

    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);

    return 1;
  }
}
