// import { Injectable } from '@angular/core';
// import { HttpClient } from '@angular/common/http';
// import { Observable } from 'rxjs';

// @Injectable({
//   providedIn: 'root'
// })
// export class AuthService {
//   private apiUrl = 'http://localhost:3000/auth';

//   constructor(private http: HttpClient) {}

//   // ✅ Login method
//   login(data: any): Observable<any> {
//     return this.http.post(`${this.apiUrl}/login`, data);
//   }

//   // ✅ Signup method
//   signup(data: any): Observable<any> {
//     return this.http.post(`${this.apiUrl}/signup`, data);
//   }

//   // ✅ Get stored role from localStorage
//   getUserRole(): string | null {
//     return localStorage.getItem('role');
//   }
// }




import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:3000/auth';

  constructor(private http: HttpClient) {}

  // ✅ Login method (with cookies + backward compatibility)
  login(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/login`, data, {
      withCredentials: true // 👈 allows backend cookie to be received
    });
  }

  // ✅ Signup method (same as before)
  signup(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/signup`, data, {
      withCredentials: true // 👈 ensure consistent cookie handling
    });
  }

  // ✅ Logout method (new, for clearing backend cookie)
  logout(): Observable<any> {
    return this.http.post(`${this.apiUrl}/logout`, {}, { withCredentials: true });
  }

  // ✅ Get stored role (for existing UI compatibility)
  getUserRole(): string | null {
    return localStorage.getItem('role');
  }

  // ✅ Helper: store minimal safe UI data
  saveUserInfo(name: string, role: string, email: string): void {
    // ⚠️ No tokens or sensitive info — only safe display data
    localStorage.setItem('name', name);
    localStorage.setItem('role', role);
    localStorage.setItem('email', email);
  }

  clearUserInfo(): void {
    localStorage.removeItem('name');
    localStorage.removeItem('role');
    localStorage.removeItem('email');
  }

  verifyUser(): Observable<any> {
  return this.http.get(`${this.apiUrl}/me`, { withCredentials: true });
}

}
