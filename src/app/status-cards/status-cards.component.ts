import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService, StatusCard } from '../data.service';

@Component({
  selector: 'app-status-cards',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './status-cards.component.html',
  styleUrl: './status-cards.component.scss'
})
export class StatusCardsComponent implements OnInit {
  statusCards: StatusCard[] = [];

  constructor(private dataService: DataService) {}

  ngOnInit() {
    this.statusCards = this.dataService.getStatusCards();
  }
}
