import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css'
})
export class SidebarComponent {
  @Input() isOpen = true;
  @Input() userRole: string = 'student';

  menuItems = [
    { icon: '🏠', label: 'Dashboard', route: '/dashboard', roles: ['student', 'instructor', 'admin'] },
    { icon: '📚', label: 'My Courses', route: '/my-courses', roles: ['student', 'instructor', 'admin'] },
    { icon: '🔍', label: 'Browse Courses', route: '/courses', roles: ['student', 'instructor', 'admin'] },
    { icon: '👤', label: 'Profile', route: '/profile', roles: ['student', 'instructor', 'admin'] }
  ];

  getFilteredMenuItems() {
    return this.menuItems.filter(item => item.roles.includes(this.userRole));
  }
}
