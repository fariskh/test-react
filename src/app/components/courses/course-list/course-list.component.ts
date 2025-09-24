import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

interface Course {
  id: string;
  title: string;
  description: string;
  instructor: string;
  duration: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  rating: number;
  students: number;
  price: number;
  thumbnail: string;
  tags: string[];
  progress?: number;
}

@Component({
  selector: 'app-course-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './course-list.component.html',
  styleUrl: './course-list.component.css'
})
export class CourseListComponent implements OnInit {
  courses: Course[] = [];

  ngOnInit() {
    this.loadCourses();
  }

  loadCourses() {
    // Mock data - in real app, this would come from a service
    this.courses = [
      {
        id: '1',
        title: 'Complete Angular Development Course',
        description: 'Master Angular from basics to advanced concepts with hands-on projects',
        instructor: 'John Smith',
        duration: '12 hours',
        level: 'Intermediate',
        rating: 4.8,
        students: 1250,
        price: 89.99,
        thumbnail: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=250&fit=crop',
        tags: ['Angular', 'TypeScript', 'Frontend'],
        progress: 65
      },
      {
        id: '2',
        title: 'React.js Fundamentals',
        description: 'Learn React.js from scratch and build modern web applications',
        instructor: 'Sarah Johnson',
        duration: '8 hours',
        level: 'Beginner',
        rating: 4.6,
        students: 890,
        price: 59.99,
        thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=250&fit=crop',
        tags: ['React', 'JavaScript', 'Frontend'],
        progress: 30
      },
      {
        id: '3',
        title: 'Node.js Backend Development',
        description: 'Build scalable backend applications with Node.js and Express',
        instructor: 'Mike Davis',
        duration: '15 hours',
        level: 'Advanced',
        rating: 4.9,
        students: 675,
        price: 129.99,
        thumbnail: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400&h=250&fit=crop',
        tags: ['Node.js', 'Express', 'Backend'],
        progress: 85
      },
      {
        id: '4',
        title: 'Python for Data Science',
        description: 'Master Python programming for data analysis and machine learning',
        instructor: 'Emily Chen',
        duration: '20 hours',
        level: 'Intermediate',
        rating: 4.7,
        students: 2100,
        price: 99.99,
        thumbnail: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=400&h=250&fit=crop',
        tags: ['Python', 'Data Science', 'ML'],
        progress: 15
      }
    ];
  }

  getLevelBadgeClass(level: string): string {
    switch (level) {
      case 'Beginner': return 'level-beginner';
      case 'Intermediate': return 'level-intermediate';
      case 'Advanced': return 'level-advanced';
      default: return '';
    }
  }
}
