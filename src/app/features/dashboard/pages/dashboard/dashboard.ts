
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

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

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class Dashboard implements OnInit {

  employees: Employee[] = [];

  totalEmployees = 0;
  activeEmployees = 0;
  inactiveEmployees = 0;
  departmentCount = 0;

  ngOnInit(): void {
    this.loadDashboardData();
  }

  // Read employee data from Local Storage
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

    // Total employees
    this.totalEmployees = this.employees.length;

    // Active employees
    this.activeEmployees = this.employees.filter(
      employee => employee.status === 'Active'
    ).length;

    // Inactive employees
    this.inactiveEmployees = this.employees.filter(
      employee => employee.status === 'Inactive'
    ).length;

    // Unique departments used by employees
    this.departmentCount = new Set(
      this.employees.map(employee => employee.department)
    ).size;
  }
}
