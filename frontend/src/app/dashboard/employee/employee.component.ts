import { Component } from '@angular/core';
import { OrgChartComponent } from '../org-chart/org-chart';

@Component({
  selector: 'app-employee',
  standalone: true,
  imports: [OrgChartComponent],
  template: `<app-org-chart [mode]="'employee'"></app-org-chart>`
})
export class EmployeeComponent {}

