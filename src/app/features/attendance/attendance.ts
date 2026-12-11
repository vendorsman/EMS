
import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import * as XLSX from 'xlsx';

type AttendanceStatus = 'Present' | 'Absent' | 'Late' | 'Half Day';

interface Attendance {
  id: number;
  name: string;
  email: string;
  department: string;
  date: string;
  checkIn: string;
  checkOut: string;
  status: AttendanceStatus;
}

@Component({
  selector: 'app-attendance',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './attendance.html',
  styleUrl: './attendance.scss'
})
export class AttendanceComponent {

  searchText = signal('');
  selectedDepartment = signal('All');
  selectedStatus = signal('All');

  attendance = signal<Attendance[]>([
    {
      id: 1,
      name: 'Rizwan R',
      email: 'rizwan@hns.com',
      department: 'Development',
      date: '2026-12-11',
      checkIn: '09:05 AM',
      checkOut: '06:10 PM',
      status: 'Present'
    },
    {
      id: 2,
      name: 'Arun Kumar',
      email: 'arun@hns.com',
      department: 'Development',
      date: '2026-12-11',
      checkIn: '09:35 AM',
      checkOut: '06:00 PM',
      status: 'Late'
    },
    {
      id: 3,
      name: 'Priya S',
      email: 'priya@hns.com',
      department: 'HR',
      date: '2026-12-11',
      checkIn: '-',
      checkOut: '-',
      status: 'Absent'
    },
    {
      id: 4,
      name: 'Karthik M',
      email: 'karthik@hns.com',
      department: 'Testing',
      date: '2026-12-11',
      checkIn: '09:10 AM',
      checkOut: '01:00 PM',
      status: 'Half Day'
    },
    {
      id: 5,
      name: 'Sneha R',
      email: 'sneha@hns.com',
      department: 'Design',
      date: '2026-12-11',
      checkIn: '08:55 AM',
      checkOut: '06:15 PM',
      status: 'Present'
    },
    {
      id: 6,
      name: 'Vijay K',
      email: 'vijay@hns.com',
      department: 'Marketing',
      date: '2026-12-11',
      checkIn: '09:00 AM',
      checkOut: '-',
      status: 'Present'
    }
  ]);

  departments = [
    'Development',
    'HR',
    'Testing',
    'Design',
    'Marketing'
  ];

  filteredAttendance = computed(() => {
    const search = this.searchText().toLowerCase();
    const department = this.selectedDepartment();
    const status = this.selectedStatus();

    return this.attendance().filter(employee => {

      const matchesSearch =
        employee.name.toLowerCase().includes(search) ||
        employee.email.toLowerCase().includes(search);

      const matchesDepartment =
        department === 'All' ||
        employee.department === department;

      const matchesStatus =
        status === 'All' ||
        employee.status === status;

      return matchesSearch && matchesDepartment && matchesStatus;
    });
  });

  totalEmployees = computed(() => this.attendance().length);

  presentCount = computed(() =>
    this.attendance().filter(a => a.status === 'Present').length
  );

  absentCount = computed(() =>
    this.attendance().filter(a => a.status === 'Absent').length
  );

  lateCount = computed(() =>
    this.attendance().filter(a => a.status === 'Late').length
  );

  halfDayCount = computed(() =>
    this.attendance().filter(a => a.status === 'Half Day').length
  );

  get attendancePercentage(): number {
    const total = this.totalEmployees();
    if (!total) return 0;

    return Math.round(
      (this.presentCount() / total) * 100
    );
  }

  changeStatus(id: number, status: AttendanceStatus) {
    this.attendance.update(records =>
      records.map(record =>
        record.id === id
          ? { ...record, status }
          : record
      )
    );
  }

  exportExcel() {
    const data = this.filteredAttendance().map(record => ({
      'Employee ID': record.id,
      'Employee Name': record.name,
      'Email': record.email,
      'Department': record.department,
      'Date': record.date,
      'Check In': record.checkIn,
      'Check Out': record.checkOut,
      'Status': record.status
    }));

    const worksheet = XLSX.utils.json_to_sheet(data);
    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(
      workbook,
      worksheet,
      'Attendance'
    );

    XLSX.writeFile(
      workbook,
      'HNS_Attendance.xlsx'
    );
  }

  get today(): string {
    return new Date().toISOString().split('T')[0];
  }
}
