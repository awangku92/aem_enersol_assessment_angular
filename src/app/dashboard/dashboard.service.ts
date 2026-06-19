import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { DashboardApiResponse, DashboardOverview } from './models/dashboard-response.model';
import { DashboardUser } from 'src/app/core/models/user.model';

@Injectable({ providedIn: 'root' })
export class DashboardService {
  constructor(private http: HttpClient) {}

  getOverview(): Observable<DashboardOverview> {
    return this.http
      .get<DashboardApiResponse>(`${environment.apiBaseUrl}/api/dashboard`)
      .pipe(map((res) => this.normalize(res)));
  }

  private normalize(res: DashboardApiResponse): DashboardOverview {
    const donut = this.toLabelValuePairs(res?.chartDonut || []);
    const bar = this.toLabelValuePairs(res?.chartBar || res?.chartbar || []);

    return {
      donutLabels: donut.map((p) => p.label),
      donutData: donut.map((p) => p.value),
      barLabels: bar.map((p) => p.label),
      barData: bar.map((p) => p.value),
      users: this.toUsers(res?.tableUsers || [])
    };
  }

  private toLabelValuePairs(items: unknown[]): { label: string; value: number }[] {
    return items.map((item, index) => {
      if (typeof item === 'number') {
        return { label: `Item ${index + 1}`, value: item };
      }
      if (item && typeof item === 'object') {
        const obj = item as Record<string, unknown>;
        const label = (obj['label'] ?? obj['name'] ?? obj['category'] ?? obj['key'] ?? `Item ${index + 1}`) as string;
        const value = (obj['value'] ?? obj['count'] ?? obj['data'] ?? obj['y'] ?? 0) as number;
        return { label: String(label), value: Number(value) };
      }
      return { label: `Item ${index + 1}`, value: 0 };
    });
  }

  private toUsers(items: unknown[]): DashboardUser[] {
    return items.map((item) => {
      const obj = (item ?? {}) as Record<string, unknown>;
      const firstName = obj['firstName'] ?? obj['first_name'] ?? obj['FirstName'] ?? '';
      const lastName = obj['lastName'] ?? obj['last_name'] ?? obj['LastName'] ?? '';
      const userName = obj['userName'] ?? obj['username'] ?? obj['user_name'] ?? obj['UserName'] ?? '';
      return {
        firstName: String(firstName),
        lastName: String(lastName),
        userName: String(userName)
      };
    });
  }
}
