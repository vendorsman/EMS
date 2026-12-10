
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Intern {
  id: number;
  name: string;
  email: string;
  phone: string;
  college: string;
  department: string;
  mentor: string;
  startDate: string;
  endDate: string;
  status: 'Active' | 'Completed' | 'Upcoming';
}

@Component({
  selector: 'app-interns',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './interns.html',
  styleUrl: './interns.scss'
})
export class Interns implements OnInit {

  interns: Intern[] = [];

  searchText = '';
  selectedDepartment = 'All';
  selectedStatus = 'All';

  showForm = false;
  isEditMode = false;
  isViewMode = false;

  editingId: number | null = null;

  departments = [
    'Software Development',
    'Human Resources',
    'Marketing',
    'Finance',
    'IT Support',
    'UI/UX Design'
  ];

  internForm: Intern = this.emptyForm();

  ngOnInit(): void {
    this.loadInterns();
  }

  emptyForm(): Intern {
    return {
      id: 0,
      name: '',
      email: '',
      phone: '',
      college: '',
      department: '',
      mentor: '',
      startDate: '',
      endDate: '',
      status: 'Upcoming'
    };
  }

  loadInterns(): void {
    const savedData = localStorage.getItem('interns');

    if (savedData) {
      this.interns = JSON.parse(savedData);
    } else {
      this.interns = [
        {
          id: 1,
          name: 'Arun Kumar',
          email: 'arun@gmail.com',
          phone: '9876543210',
          college: 'Anna University',
          department: 'Software Development',
          mentor: 'Rizwan R.',
          startDate: '2026-12-01',
          endDate: '2027-03-01',
          status: 'Active'
        },
        {
          id: 2,
          name: 'Priya S',
          email: 'priya@gmail.com',
          phone: '9876543211',
          college: 'SRM University',
          department: 'UI/UX Design',
          mentor: 'Karthik',
          startDate: '2026-11-01',
          endDate: '2027-02-01',
          status: 'Active'
        },
        {
          id: 3,
          name: 'Rahul M',
          email: 'rahul@gmail.com',
          phone: '9876543212',
          college: 'Saveetha Engineering College',
          department: 'Marketing',
          mentor: 'Divya',
          startDate: '2026-08-01',
          endDate: '2026-11-01',
          status: 'Completed'
        }
      ];

      this.saveInterns();
    }
  }

  saveInterns(): void {
    localStorage.setItem('interns', JSON.stringify(this.interns));
  }

  get filteredInterns(): Intern[] {
    return this.interns.filter(intern => {

      const search = this.searchText.toLowerCase();

      const matchesSearch =
        intern.name.toLowerCase().includes(search) ||
        intern.email.toLowerCase().includes(search) ||
        intern.college.toLowerCase().includes(search);

      const matchesDepartment =
        this.selectedDepartment === 'All' ||
        intern.department === this.selectedDepartment;

      const matchesStatus =
        this.selectedStatus === 'All' ||
        intern.status === this.selectedStatus;

      return matchesSearch && matchesDepartment && matchesStatus;
    });
  }

  get totalInterns(): number {
    return this.interns.length;
  }

  get activeInterns(): number {
    return this.interns.filter(i => i.status === 'Active').length;
  }

  get completedInterns(): number {
    return this.interns.filter(i => i.status === 'Completed').length;
  }

  get upcomingInterns(): number {
    return this.interns.filter(i => i.status === 'Upcoming').length;
  }

  openAddForm(): void {
    this.internForm = this.emptyForm();
    this.isEditMode = false;
    this.isViewMode = false;
    this.editingId = null;
    this.showForm = true;
  }

  editIntern(intern: Intern): void {
    this.internForm = { ...intern };
    this.editingId = intern.id;
    this.isEditMode = true;
    this.isViewMode = false;
    this.showForm = true;
  }

  viewIntern(intern: Intern): void {
    this.internForm = { ...intern };
    this.isViewMode = true;
    this.isEditMode = false;
    this.showForm = true;
  }

  closeForm(): void {
    this.showForm = false;
    this.internForm = this.emptyForm();
  }

  saveIntern(): void {

    if (this.isEditMode && this.editingId !== null) {

      this.interns = this.interns.map(intern =>
        intern.id === this.editingId
          ? { ...this.internForm, id: this.editingId }
          : intern
      );

    } else {

      const newIntern: Intern = {
        ...this.internForm,
        id: this.interns.length
          ? Math.max(...this.interns.map(i => i.id)) + 1
          : 1
      };

      this.interns.unshift(newIntern);
    }

    this.saveInterns();
    this.closeForm();
  }

  deleteIntern(id: number): void {
    if (confirm('Are you sure you want to delete this intern?')) {
      this.interns = this.interns.filter(i => i.id !== id);
      this.saveInterns();
    }
  }
}
