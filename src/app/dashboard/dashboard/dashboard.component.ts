import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ChartConfiguration, ChartData } from 'chart.js';
import { AuthService } from 'src/app/core/services/auth.service';
import { DashboardService } from '../dashboard.service';
import { DashboardUser } from 'src/app/core/models/user.model';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  loading = true;
  loadError = false;
  users: DashboardUser[] = [];

  donutChartData: ChartData<'doughnut'> = { labels: [], datasets: [{ data: [] }] };
  donutChartOptions: ChartConfiguration<'doughnut'>['options'] = {
    plugins: { legend: { display: false } }
  };

  barChartData: ChartData<'bar'> = { labels: [], datasets: [{ data: [], label: '' }] };
  barChartOptions: ChartConfiguration<'bar'>['options'] = {
    plugins: { legend: { display: false } }
  };

  private grayPalette = ['#cfcfcf', '#b0b0b0', '#909090', '#787878', '#a0a0a0', '#606060'];

  constructor(
    private dashboardService: DashboardService,
    private auth: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loading = true;
    this.dashboardService.getOverview().subscribe({
      next: (overview) => {
        this.users = overview.users;

        this.donutChartData = {
          labels: overview.donutLabels,
          datasets: [{ data: overview.donutData, backgroundColor: this.grayPalette }]
        };

        this.barChartData = {
          labels: overview.barLabels,
          datasets: [{ data: overview.barData, label: 'Value', backgroundColor: '#9e9e9e' }]
        };

        this.loading = false;
      },
      error: () => {
        this.loading = false;
        this.loadError = true;
      }
    });
  }

  signOut(): void {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}
