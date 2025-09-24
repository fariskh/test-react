import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { delay, map } from 'rxjs/operators';
import { User, LoginCredentials, RegisterData } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly TOKEN_KEY = 'lms_auth_token';
  private readonly USER_KEY = 'lms_user_data';
  
  private currentUserSubject = new BehaviorSubject<User | null>(this.getUserFromStorage());
  public currentUser$ = this.currentUserSubject.asObservable();
  
  private isAuthenticatedSubject = new BehaviorSubject<boolean>(this.hasValidToken());
  public isAuthenticated$ = this.isAuthenticatedSubject.asObservable();

  constructor() {}

  login(credentials: LoginCredentials): Observable<{ success: boolean; user?: User; error?: string }> {
    // Simulate API call with delay
    return of(null).pipe(
      delay(1000),
      map(() => {
        // Mock authentication - in real app, this would be an HTTP call
        if (credentials.email && credentials.password) {
          const mockUser: User = {
            id: '1',
            email: credentials.email,
            name: this.getNameFromEmail(credentials.email),
            role: credentials.email.includes('admin') ? 'admin' : 
                  credentials.email.includes('instructor') ? 'instructor' : 'student',
            avatar: `https://ui-avatars.com/api/?name=${this.getNameFromEmail(credentials.email)}&background=4f46e5&color=fff`,
            enrolledCourses: ['course1', 'course2'],
            createdAt: new Date()
          };

          const token = this.generateMockToken();
          
          localStorage.setItem(this.TOKEN_KEY, token);
          localStorage.setItem(this.USER_KEY, JSON.stringify(mockUser));
          
          this.currentUserSubject.next(mockUser);
          this.isAuthenticatedSubject.next(true);
          
          return { success: true, user: mockUser };
        } else {
          return { success: false, error: 'Invalid credentials' };
        }
      })
    );
  }

  register(registerData: RegisterData): Observable<{ success: boolean; user?: User; error?: string }> {
    return of(null).pipe(
      delay(1000),
      map(() => {
        // Mock registration
        const mockUser: User = {
          id: Date.now().toString(),
          email: registerData.email,
          name: registerData.name,
          role: registerData.role,
          avatar: `https://ui-avatars.com/api/?name=${registerData.name}&background=4f46e5&color=fff`,
          enrolledCourses: [],
          createdAt: new Date()
        };

        const token = this.generateMockToken();
        
        localStorage.setItem(this.TOKEN_KEY, token);
        localStorage.setItem(this.USER_KEY, JSON.stringify(mockUser));
        
        this.currentUserSubject.next(mockUser);
        this.isAuthenticatedSubject.next(true);
        
        return { success: true, user: mockUser };
      })
    );
  }

  logout(): void {
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.USER_KEY);
    this.currentUserSubject.next(null);
    this.isAuthenticatedSubject.next(false);
  }

  getCurrentUser(): User | null {
    return this.currentUserSubject.value;
  }

  isAuthenticated(): boolean {
    return this.isAuthenticatedSubject.value;
  }

  private getUserFromStorage(): User | null {
    const userData = localStorage.getItem(this.USER_KEY);
    return userData ? JSON.parse(userData) : null;
  }

  private hasValidToken(): boolean {
    const token = localStorage.getItem(this.TOKEN_KEY);
    return !!token;
  }

  private generateMockToken(): string {
    return 'mock_jwt_' + btoa(Date.now().toString());
  }

  private getNameFromEmail(email: string): string {
    return email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
  }
}
