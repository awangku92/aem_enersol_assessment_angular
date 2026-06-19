import { DashboardUser } from 'src/app/core/models/user.model';

export interface DashboardApiResponse {
  chartDonut: unknown[];
  chartBar?: unknown[];
  chartbar?: unknown[];
  tableUsers: unknown[];
}

export interface DashboardOverview {
  donutLabels: string[];
  donutData: number[];
  barLabels: string[];
  barData: number[];
  users: DashboardUser[];
}
