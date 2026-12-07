
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DatePipe } from '@angular/common';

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
  selector: 'app-employee-list',
  standalone: true,
  imports: [FormsModule, DatePipe],
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.scss'
})
export class EmployeeList implements OnInit {

  employees: Employee[] = [];

  searchText = '';

  showForm = false;
  isEditing = false;

  employeeForm: Employee = this.emptyEmployee();

  departments = [
    'IT',
    'HR',
    'Finance',
    'Marketing',
    'Engineering',
    'Sales',
    'Operations'
  ];

  ngOnInit(): void {
    this.loadEmployees();
  }

  // Create empty employee
  emptyEmployee(): Employee {
    return {
      id: '',
      name: '',
      email: '',
      designation: '',
      department: '',
      experience: 0,
      joiningDate: '',
      status: 'Active'
    };
  }

  // Load data from Local Storage
  loadEmployees(): void {
    const savedData = localStorage.getItem('employees');

    if (savedData) {
      try {
        this.employees = JSON.parse(savedData);
      } catch {
        this.employees = [];
      }
    }
  }

  // Save data to Local Storage
  saveToStorage(): void {
    localStorage.setItem(
      'employees',
      JSON.stringify(this.employees)
    );
  }

  // Generate unique employee ID
  generateEmployeeId(): string {
    const maxId = this.employees.reduce((max, employee) => {
      const number = Number(
        employee.id.replace('EMP', '')
      );

      return Math.max(max, number || 0);
    }, 1000);

    return 'EMP' + (maxId + 1);
  }

  // Total employees
  get totalEmployees(): number {
    return this.employees.length;
  }

  // Active employees
  get activeEmployeesCount(): number {
    return this.employees.filter(
      employee => employee.status === 'Active'
    ).length;
  }

  // Inactive employees
  get inactiveEmployeesCount(): number {
    return this.employees.filter(
      employee => employee.status === 'Inactive'
    ).length;
  }

  // Total departments
  get departmentCount(): number {
    return new Set(
      this.employees.map(employee => employee.department)
    ).size;
  }

  // Search employees
  get filteredEmployees(): Employee[] {
    const search = this.searchText.toLowerCase().trim();

    return this.employees.filter(employee =>
      employee.id.toLowerCase().includes(search) ||
      employee.name.toLowerCase().includes(search) ||
      employee.email.toLowerCase().includes(search) ||
      employee.designation.toLowerCase().includes(search) ||
      employee.department.toLowerCase().includes(search)
    );
  }

  // Open add form
  openAddForm(): void {
    this.isEditing = false;
    this.employeeForm = this.emptyEmployee();
    this.showForm = true;
  }

  // Save employee
  saveEmployee(): void {

    const name = this.employeeForm.name.trim();
    const email = this.employeeForm.email.trim();

    if (
      !name ||
      !email ||
      !this.employeeForm.designation.trim() ||
      !this.employeeForm.department ||
      !this.employeeForm.joiningDate
    ) {
      alert('Please fill all required fields.');
      return;
    }

    if (
      !Number.isFinite(this.employeeForm.experience) ||
      this.employeeForm.experience < 0
    ) {
      alert('Enter a valid experience.');
      return;
    }

    if (this.isEditing) {

      const index = this.employees.findIndex(
        employee => employee.id === this.employeeForm.id
      );

      if (index !== -1) {
        this.employees[index] = {
          ...this.employeeForm,
          name,
          email
        };
      }

    } else {

      this.employeeForm.id = this.generateEmployeeId();

      this.employees.push({
        ...this.employeeForm,
        name,
        email
      });

    }

    this.saveToStorage();
    this.closeForm();
  }

  // Edit employee
  editEmployee(employee: Employee): void {
    this.isEditing = true;
    this.employeeForm = { ...employee };
    this.showForm = true;
  }

  // Delete employee
  deleteEmployee(id: string): void {

    const confirmDelete = confirm(
      'Are you sure you want to delete this employee?'
    );

    if (confirmDelete) {
      this.employees = this.employees.filter(
        employee => employee.id !== id
      );

      this.saveToStorage();
    }
  }

  // Change employee status
  toggleStatus(employee: Employee): void {

    employee.status =
      employee.status === 'Active' ? 'Inactive' : 'Active';

    this.saveToStorage();
  }

  // Close modal
  closeForm(): void {
    this.showForm = false;
    this.employeeForm = this.emptyEmployee();
    this.isEditing = false;
  }

}
