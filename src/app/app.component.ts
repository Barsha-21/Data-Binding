import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface RegistrationForm {
  name: string;
  email: string;
  age: number | null;
  course: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'User Registration Form';
  message = '';
  isSubmitted = false;

  courses = ['Angular', 'Java', 'Python', 'Web Development', 'Data Science'];

  user: RegistrationForm = {
    name: '',
    email: '',
    age: null,
    course: ''
  };

  register(): void {
    this.isSubmitted = true;
    this.message = `Registration submitted for ${this.user.name || 'the user'}.`;
  }

  resetForm(): void {
    this.user = {
      name: '',
      email: '',
      age: null,
      course: ''
    };
    this.message = '';
    this.isSubmitted = false;
  }
}
