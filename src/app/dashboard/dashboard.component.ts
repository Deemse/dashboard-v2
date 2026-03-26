import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';
import { StatusCardsComponent } from '../status-cards/status-cards.component';
import { ShootScheduleComponent } from '../shoot-schedule/shoot-schedule.component';
import { DataExplorerComponent } from '../data-explorer/data-explorer.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [StatusCardsComponent, ShootScheduleComponent, DataExplorerComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent {
  constructor(private authService: AuthService, private router: Router) {}

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
