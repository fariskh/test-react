import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';

interface Course {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  instructor: string;
  duration: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  rating: number;
  students: number;
  price: number;
  thumbnail: string;
  tags: string[];
  lessons: Lesson[];
  progress?: number;
}

interface Lesson {
  id: string;
  title: string;
  duration: string;
  type: 'video' | 'quiz' | 'assignment';
  completed: boolean;
}

@Component({
  selector: 'app-course-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './course-detail.component.html',
  styleUrl: './course-detail.component.css'
})
export class CourseDetailComponent implements OnInit {
  course: Course | null = null;
  courseId: string = '';

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.courseId = params['id'];
      this.loadCourse();
    });
  }

  loadCourse() {
    // Mock course data - in real app, fetch from service
    this.course = {
      id: this.courseId,
      title: 'Complete Angular Development Course',
      description: 'Master Angular from basics to advanced concepts with hands-on projects',
      longDescription: 'This comprehensive course covers everything you need to know about Angular development. From basic concepts like components and directives to advanced topics like state management, testing, and deployment. You will build real-world projects and gain practical experience.',
      instructor: 'John Smith',
      duration: '12 hours',
      level: 'Intermediate',
      rating: 4.8,
      students: 1250,
      price: 89.99,
      thumbnail: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&h=400&fit=crop',
      tags: ['Angular', 'TypeScript', 'Frontend'],
      progress: 35,
      lessons: [
        { id: '1', title: 'Introduction to Angular', duration: '45 min', type: 'video', completed: true },
        { id: '2', title: 'Setting up Development Environment', duration: '30 min', type: 'video', completed: true },
        { id: '3', title: 'Components and Templates', duration: '60 min', type: 'video', completed: true },
        { id: '4', title: 'Quiz: Angular Basics', duration: '15 min', type: 'quiz', completed: false },
        { id: '5', title: 'Services and Dependency Injection', duration: '50 min', type: 'video', completed: false },
        { id: '6', title: 'Routing and Navigation', duration: '55 min', type: 'video', completed: false },
        { id: '7', title: 'Forms and Validation', duration: '70 min', type: 'video', completed: false },
        { id: '8', title: 'Assignment: Build a Todo App', duration: '2 hours', type: 'assignment', completed: false }
      ]
    };
  }

  getLevelBadgeClass(level: string): string {
    switch (level) {
      case 'Beginner': return 'level-beginner';
      case 'Intermediate': return 'level-intermediate';
      case 'Advanced': return 'level-advanced';
      default: return '';
    }
  }

  getLessonIcon(type: string): string {
    switch (type) {
      case 'video': return '▶️';
      case 'quiz': return '❓';
      case 'assignment': return '📝';
      default: return '📄';
    }
  }

  onEnroll() {
    // Handle enrollment logic
    console.log('Enrolling in course:', this.courseId);
  }

  onContinueLearning() {
    // Handle continue learning logic
    console.log('Continuing course:', this.courseId);
  }
}
