import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

interface EnrolledCourse {
  id: string;
  title: string;
  instructor: string;
  progress: number;
  thumbnail: string;
  nextLesson: string;
  totalLessons: number;
  completedLessons: number;
  lastAccessed: Date;
  status: 'in-progress' | 'completed' | 'not-started';
}

@Component({
  selector: 'app-my-courses',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './my-courses.component.html',
  styleUrl: './my-courses.component.css'
})
export class MyCoursesComponent implements OnInit {
  enrolledCourses: EnrolledCourse[] = [];
  selectedFilter = 'all';

  ngOnInit() {
    this.loadEnrolledCourses();
  }

  loadEnrolledCourses() {
    // Mock data - in real app, fetch from service
    this.enrolledCourses = [
      {
        id: '1',
        title: 'Complete Angular Development Course',
        instructor: 'John Smith',
        progress: 65,
        thumbnail: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=250&fit=crop',
        nextLesson: 'Services and Dependency Injection',
        totalLessons: 12,
        completedLessons: 8,
        lastAccessed: new Date('2024-01-15'),
        status: 'in-progress'
      },
      {
        id: '2',
        title: 'React.js Fundamentals',
        instructor: 'Sarah Johnson',
        progress: 100,
        thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=250&fit=crop',
        nextLesson: 'Course Completed',
        totalLessons: 8,
        completedLessons: 8,
        lastAccessed: new Date('2024-01-10'),
        status: 'completed'
      },
      {
        id: '3',
        title: 'Node.js Backend Development',
        instructor: 'Mike Davis',
        progress: 30,
        thumbnail: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400&h=250&fit=crop',
        nextLesson: 'Express.js Routing',
        totalLessons: 15,
        completedLessons: 4,
        lastAccessed: new Date('2024-01-12'),
        status: 'in-progress'
      },
      {
        id: '4',
        title: 'Python for Data Science',
        instructor: 'Emily Chen',
        progress: 0,
        thumbnail: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=400&h=250&fit=crop',
        nextLesson: 'Introduction to Python',
        totalLessons: 20,
        completedLessons: 0,
        lastAccessed: new Date('2024-01-08'),
        status: 'not-started'
      }
    ];
  }

  filterCourses(filter: string) {
    this.selectedFilter = filter;
  }

  getFilteredCourses() {
    if (this.selectedFilter === 'all') {
      return this.enrolledCourses;
    }
    return this.enrolledCourses.filter(course => course.status === this.selectedFilter);
  }

  getStatusBadgeClass(status: string): string {
    switch (status) {
      case 'completed': return 'status-completed';
      case 'in-progress': return 'status-in-progress';
      case 'not-started': return 'status-not-started';
      default: return '';
    }
  }

  getStatusText(status: string): string {
    switch (status) {
      case 'completed': return 'Completed';
      case 'in-progress': return 'In Progress';
      case 'not-started': return 'Not Started';
      default: return '';
    }
  }
}
