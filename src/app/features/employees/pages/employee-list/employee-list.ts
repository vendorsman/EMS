
import { Component, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';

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
  imports: [CommonModule, FormsModule, DatePipe],
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.scss'
})
export class EmployeeList implements OnInit {

  //error notification
  notificationMessage = '';
notificationType: 'success' | 'error' = 'error';

showNotification(message: string, type: 'success' | 'error'): void {
  this.notificationMessage = message;
  this.notificationType = type;
}

  employees: Employee[] = [];

  departments = [
    'IT',
    'HR',
    'Finance',
    'Marketing',
    'Engineering',
    'Sales',
    'Operations',
    'Scientist'
  ];

  searchText = '';

  showForm = false;
  isEditing = false;

  employeeForm: Employee = this.emptyEmployee();

  ngOnInit(): void {
    this.loadFromStorage();
  }

  // Current local date
  get today(): string {
    const date = new Date();

    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
  }

  // Empty employee
  emptyEmployee(): Employee {
    return {
      id: '',
      name: '',
      email: '',
      designation: '',
      department: '',
      experience: 0,
      joiningDate: '',
      status: 'Inactive'
    };
  }

  // Open Add Form
  openAddForm(): void {
    this.isEditing = false;
    this.employeeForm = this.emptyEmployee();
    this.showForm = true;
  }

  // Open Edit Form
  editEmployee(employee: Employee): void {
    this.isEditing = true;
    this.employeeForm = { ...employee };
    this.showForm = true;
  }

  // Close Form
  closeForm(): void {
    this.showForm = false;
    this.isEditing = false;
    this.employeeForm = this.emptyEmployee();
  }

  // Duplicate Email Validation
  isDuplicateEmail(): boolean {
    const email = this.employeeForm.email.trim().toLowerCase();

    if (!email) return false;

    return this.employees.some(employee =>
      employee.email.trim().toLowerCase() === email &&
      employee.id !== this.employeeForm.id
    );
  }

  // Experience Validation
  isValidExperience(value: number | string): boolean {
    const experience = Number(value);

    return Number.isFinite(experience) &&
      experience >= 0 &&
      experience <= 50 &&
      Number.isInteger(experience * 2);
  }

  // Joining Date Validation
  isValidJoiningDate(value: string): boolean {
    if (!value) return false;

    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);

    if (!match) return false;

    const year = Number(match[1]);
    const month = Number(match[2]);
    const day = Number(match[3]);

    if (year < 1900 || year > new Date().getFullYear()) {
      return false;
    }

    const selectedDate = new Date(year, month - 1, day);

    if (
      selectedDate.getFullYear() !== year ||
      selectedDate.getMonth() !== month - 1 ||
      selectedDate.getDate() !== day
    ) {
      return false;
    }

    return value <= this.today;
  }

  // Save Employee
  saveEmployee(form: NgForm): void {

    form.control.markAllAsTouched();

    if (form.invalid) return;

    const name = this.employeeForm.name.trim();
    const email = this.employeeForm.email.trim().toLowerCase();
    const designation = this.employeeForm.designation.trim();
    const department = this.employeeForm.department;
    const experience = Number(this.employeeForm.experience);
    const joiningDate = this.employeeForm.joiningDate;

    if (this.isDuplicateEmail()) return;

    if (!this.isValidExperience(experience)) return;

    if (!this.isValidJoiningDate(joiningDate)) return;

    const employeeData: Employee = {
      ...this.employeeForm,
      name,
      email,
      designation,
      department,
      experience,
      joiningDate
    };

    // Update
    if (this.isEditing) {
      const index = this.employees.findIndex(
        employee => employee.id === this.employeeForm.id
      );

      if (index !== -1) {
        this.employees[index] = employeeData;
      }
    }

    // Add
    else {
      employeeData.id = this.generateEmployeeId();
      this.employees.push(employeeData);
    }

    this.saveToStorage();
    this.closeForm();
  }

  // Generate Employee ID
  generateEmployeeId(): string {
    const highestId = this.employees.reduce((max, employee) => {
      const number = Number(employee.id.replace('EMP', ''));

      return Number.isFinite(number) ? Math.max(max, number) : max;
    }, 1000);

    return `EMP${highestId + 1}`;
  }

  // Save Local Storage
  saveToStorage(): void {
    localStorage.setItem('employees', JSON.stringify(this.employees));
  }

  // Load Local Storage
  loadFromStorage(): void {
    const data = localStorage.getItem('employees');

    if (data) {
      try {
        this.employees = JSON.parse(data);
      } catch {
        this.employees = [];
      }
    }
  }

  // Delete Employee
  deleteEmployee(id: string): void {
    if (!confirm('Are you sure you want to delete this employee?')) {
      return;
    }

    this.employees = this.employees.filter(
      employee => employee.id !== id
    );

    this.saveToStorage();
  }

  // Toggle Status
  toggleStatus(employee: Employee): void {
    employee.status =
      employee.status === 'Active' ? 'Inactive' : 'Active';

    this.saveToStorage();
  }

  // Search Employees
  get filteredEmployees(): Employee[] {
    const search = this.searchText.toLowerCase();

    return this.employees.filter(employee =>
      (
        employee.name.toLowerCase().includes(search) ||
        employee.email.toLowerCase().includes(search) ||
        employee.id.toLowerCase().includes(search) ||
        employee.designation.toLowerCase().includes(search)
      )
    );
  }

  // Dashboard Counts
  get totalEmployees(): number {
    return this.employees.length;
  }

  get activeEmployeesCount(): number {
    return this.employees.filter(
      employee => employee.status === 'Active'
    ).length;
  }

  get inactiveEmployeesCount(): number {
    return this.employees.filter(
      employee => employee.status === 'Inactive'
    ).length;
  }

  get departmentCount(): number {
    return new Set(
      this.employees.map(employee => employee.department)
    ).size;
  }
  
}
