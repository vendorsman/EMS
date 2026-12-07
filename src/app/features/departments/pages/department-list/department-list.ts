
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Department {
  id: string;
  name: string;
  description: string;
  departmentHead: string;
  location: string;
  status: 'Active' | 'Inactive';
}

interface Employee {
  id: string;
  department: string;
}

@Component({
  selector: 'app-department-list',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './department-list.html',
  styleUrl: './department-list.scss'
})
export class DepartmentList implements OnInit {

  departments: Department[] = [];
  employees: Employee[] = [];

  searchText = '';
  showForm = false;
  isEditing = false;

  departmentForm: Department = this.emptyDepartment();

  ngOnInit(): void {
    this.loadDepartments();
    this.loadEmployees();
  }

  emptyDepartment(): Department {
    return {
      id: '',
      name: '',
      description: '',
      departmentHead: '',
      location: '',
      status: 'Active'
    };
  }

  loadDepartments(): void {
    const data = localStorage.getItem('departments');

    if (data) {
      try {
        this.departments = JSON.parse(data);
      } catch {
        this.departments = [];
      }
    }
  }

  loadEmployees(): void {
    const data = localStorage.getItem('employees');

    if (data) {
      try {
        this.employees = JSON.parse(data);
      } catch {
        this.employees = [];
      }
    }
  }

  saveToStorage(): void {
    localStorage.setItem('departments', JSON.stringify(this.departments));
  }

  generateDepartmentId(): string {
    const maxId = this.departments.reduce((max, department) => {
      const number = Number(department.id.replace('DEPT', ''));
      return Math.max(max, number || 0);
    }, 1000);

    return 'DEPT' + (maxId + 1);
  }

  get totalDepartments(): number {
    return this.departments.length;
  }

  get activeDepartments(): number {
    return this.departments.filter(d => d.status === 'Active').length;
  }

  get inactiveDepartments(): number {
    return this.departments.filter(d => d.status === 'Inactive').length;
  }

  get totalEmployees(): number {
    return this.employees.length;
  }

  get filteredDepartments(): Department[] {
    const search = this.searchText.toLowerCase().trim();

    return this.departments.filter(d =>
      d.id.toLowerCase().includes(search) ||
      d.name.toLowerCase().includes(search) ||
      d.departmentHead.toLowerCase().includes(search) ||
      d.location.toLowerCase().includes(search)
    );
  }

  getEmployeeCount(departmentName: string): number {
    return this.employees.filter(
      e => e.department.toLowerCase() === departmentName.toLowerCase()
    ).length;
  }

  openAddForm(): void {
    this.isEditing = false;
    this.departmentForm = this.emptyDepartment();
    this.showForm = true;
  }

  saveDepartment(): void {
    const name = this.departmentForm.name.trim();

    if (!name || !this.departmentForm.departmentHead.trim()) {
      alert('Please fill all required fields.');
      return;
    }

    const duplicate = this.departments.some(d =>
      d.name.toLowerCase() === name.toLowerCase() &&
      d.id !== this.departmentForm.id
    );

    if (duplicate) {
      alert('Department already exists.');
      return;
    }

    if (this.isEditing) {
      const index = this.departments.findIndex(
        d => d.id === this.departmentForm.id
      );

      if (index !== -1) {
        this.departments[index] = { ...this.departmentForm, name };
      }
    } else {
      this.departmentForm.id = this.generateDepartmentId();
      this.departments.push({ ...this.departmentForm, name });
    }

    this.saveToStorage();
    this.closeForm();
  }

  editDepartment(department: Department): void {
    this.isEditing = true;
    this.departmentForm = { ...department };
    this.showForm = true;
  }

  deleteDepartment(id: string): void {
    const department = this.departments.find(d => d.id === id);

    if (!department) return;

    const count = this.getEmployeeCount(department.name);

    if (count > 0) {
      alert(`Cannot delete. ${count} employees are assigned to this department.`);
      return;
    }

    if (confirm('Are you sure you want to delete this department?')) {
      this.departments = this.departments.filter(d => d.id !== id);
      this.saveToStorage();
    }
  }

  toggleStatus(department: Department): void {
    department.status =
      department.status === 'Active' ? 'Inactive' : 'Active';

    this.saveToStorage();
  }

  closeForm(): void {
    this.showForm = false;
    this.isEditing = false;
    this.departmentForm = this.emptyDepartment();
  }
}
