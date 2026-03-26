import { Component, input, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService, Product } from '../data.service';

@Component({
  selector: 'app-data-table',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './data-table.component.html',
  styleUrl: './data-table.component.scss'
})
export class DataTableComponent {
  filter = input<string>('All');
  tab = input<string>('Products');
  
  filteredData = computed(() => {
    return this.dataService.getFilteredData(this.tab(), this.filter());
  });

  isProductsTab = computed(() => this.tab() === 'Products');
  isShotsTab = computed(() => this.tab() === 'Shots');
  isArtworkTab = computed(() => this.tab() === 'Artwork');

  constructor(private dataService: DataService) {}
}
