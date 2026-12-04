import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss'
})
export class Navbar {

  // Sidebar
  isSidebarOpen = signal(false);

  // Notifications
  isNotificationOpen = signal(false);

  // Messages
  isMessageOpen = signal(false);

  // Profile
  isProfileOpen = signal(false);


  // Toggle Sidebar
  toggleSidebar() {
    this.isSidebarOpen.update(value => !value);
  }

  // Toggle Notifications
  toggleNotifications() {
    this.isNotificationOpen.update(value => !value);
  }

  // Toggle Messages
  toggleMessages() {
    this.isMessageOpen.update(value => !value);
  }

  // Toggle Profile
  toggleProfile() {
    this.isProfileOpen.update(value => !value);
  }

  // Logout
  logout() {
    console.log('User logged out');
  }
  searchTerm = signal('');

  onSearch(value: string) {
    this.searchTerm.set(value);
  }

}
