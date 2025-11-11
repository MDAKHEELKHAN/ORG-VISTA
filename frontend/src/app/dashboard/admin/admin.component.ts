import { Component } from '@angular/core';
import { OrgChartComponent } from '../org-chart/org-chart'; 

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [OrgChartComponent],
  template: `<app-org-chart [mode]="'admin'"></app-org-chart>`,
})
export class AdminComponent {}

