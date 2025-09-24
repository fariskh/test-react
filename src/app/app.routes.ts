import { Routes } from '@angular/router';
import { AuthGuard } from './guards/auth.guard';
import { GuestGuard } from './guards/guest.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/dashboard',
    pathMatch: 'full'
  },
  {
    path: 'login',
    loadComponent: () => import('./components/auth/login/login.component').then(m => m.LoginComponent),
    canActivate: [GuestGuard]
  },
  {
    path: 'register',
    loadComponent: () => import('./components/auth/register/register.component').then(m => m.RegisterComponent),
    canActivate: [GuestGuard]
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./components/dashboard/dashboard.component').then(m => m.DashboardComponent),
    canActivate: [AuthGuard]
  },
  {
    path: 'profile',
    loadComponent: () => import('./components/profile/profile.component').then(m => m.ProfileComponent),
    canActivate: [AuthGuard]
  },
  {
    path: 'courses',
    loadComponent: () => import('./components/courses/course-list/course-list.component').then(m => m.CourseListComponent),
    canActivate: [AuthGuard]
  },
  {
    path: 'course/:id',
    loadComponent: () => import('./components/courses/course-detail/course-detail.component').then(m => m.CourseDetailComponent),
    canActivate: [AuthGuard]
  },
  {
    path: 'my-courses',
    loadComponent: () => import('./components/courses/my-courses/my-courses.component').then(m => m.MyCoursesComponent),
    canActivate: [AuthGuard]
  },
  {
    path: '**',
    redirectTo: '/dashboard'
  }
];
