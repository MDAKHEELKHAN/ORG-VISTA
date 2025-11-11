import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';


@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css']
})
export class SignupComponent implements OnInit {
  form: any = { name: '', email: '', password: '', confirm: '', role: '', managerId: null, department: '' };
  managers: any[] = [];
  error = '';

  constructor(private auth: AuthService, private http: HttpClient) {}

  ngOnInit() {
    this.loadManagers();
  }

  loadManagers() {
    this.http.get<any[]>('http://localhost:3000/users').subscribe(res => {
      this.managers = res.filter(u => u.role === 'Admin' || u.role === 'HR');
    });
  }

  onSubmit() {
    if (this.form.password !== this.form.confirm) {
      this.error = 'Passwords do not match';
      return;
    }
    this.auth.signup(this.form).subscribe({
      error: err => (this.error = err.error.message || 'Signup failed')
    });
  }
}
