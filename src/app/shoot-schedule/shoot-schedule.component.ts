import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService, DaySchedule } from '../data.service';

@Component({
  selector: 'app-shoot-schedule',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './shoot-schedule.component.html',
  styleUrl: './shoot-schedule.component.scss'
})
export class ShootScheduleComponent implements OnInit {
  schedule: DaySchedule[] = [];
  times: string[] = [];

  constructor(private dataService: DataService) {}

  ngOnInit() {
    this.schedule = this.dataService.getSchedule();
    this.times = this.generateTimes();
  }

  private generateTimes(): string[] {
    const times = [];
    for (let i = 8; i <= 18; i++) {
      const hour = i === 12 ? 12 : i % 12;
      const ampm = i < 12 ? 'AM' : 'PM';
      times.push(`${hour} ${ampm}`);
    }
    return times;
  }

  getShootForTime(day: DaySchedule, time: string): any {
    return day.shoots.find(s => s.time.startsWith(time.split(':')[0]));
  }
}
