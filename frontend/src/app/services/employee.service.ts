// import { Injectable } from '@angular/core';
// import { HttpClient } from '@angular/common/http';
// import { Observable } from 'rxjs';

// @Injectable({ providedIn: 'root' })
// export class EmployeeService {
//   private apiUrl = 'http://localhost:3000/employees';

//   constructor(private http: HttpClient) {}

//   //  Get all employees
//  getEmployees(): Observable<any> {
//   return this.http.get(this.apiUrl, { withCredentials: true });
// }


//   // Add a new employee
//   addEmployee(payload: {
//     name: string;
//     role: string;
//     email: string;
//     managerId?: string | null;
//   }): Observable<any> {
//     return this.http.post(this.apiUrl, payload);
//   }
// }

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class EmployeeService {
  private apiUrl = 'http://localhost:3000/employees'; // ✅ Check this URL

  constructor(private http: HttpClient) {}

  getEmployees(): Observable<any> {
    return this.http.get(this.apiUrl, { withCredentials: true }); // ✅ Important
  }

  addEmployee(data: any): Observable<any> {
    return this.http.post(this.apiUrl, data, { withCredentials: true });
  }

  updateManager(id: string, managerId: string): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}/manager`, { managerId }, { withCredentials: true });
  }

  deleteEmployee(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`, { withCredentials: true });
  }
}


