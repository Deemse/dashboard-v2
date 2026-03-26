import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataTableComponent } from '../data-table/data-table.component';
import { StatusCardsComponent } from '../status-cards/status-cards.component';

@Component({
  selector: 'app-data-explorer',
  standalone: true,
  imports: [CommonModule, DataTableComponent, StatusCardsComponent],
  templateUrl: './data-explorer.component.html',
  styleUrl: './data-explorer.component.scss'
})
export class DataExplorerComponent {
  activeTab = signal('Products');
  activeFilter = signal('All');
  tabs = ['Products', 'Shots', 'Artwork'];
  filters = ['All', 'Not Received', 'In Stock', 'Damaged', 'At Risk'];

  setTab(tab: string) {
    this.activeTab.set(tab);
  }

  setFilter(filter: string) {
    this.activeFilter.set(filter);
  }
}
