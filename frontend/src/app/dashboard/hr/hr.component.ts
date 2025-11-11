import { Component } from '@angular/core';
import { OrgChartComponent } from '../org-chart/org-chart';

@Component({
  selector: 'app-hr',
  standalone: true,
  imports: [OrgChartComponent],
  template: `<app-org-chart [mode]="'hr'"></app-org-chart>`
})
export class HrComponent {}
