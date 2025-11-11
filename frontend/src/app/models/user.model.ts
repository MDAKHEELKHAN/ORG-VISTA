export interface User {
  _id?: string;
  name: string;
  email: string;
  role: 'Admin' | 'HR' | 'Employee';
  department?: string;
  managerId?: string | null;
  token?: string;
}
