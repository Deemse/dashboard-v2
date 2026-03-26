import { Injectable, signal } from '@angular/core';

export interface Product {
  sku: string;
  product: string;
  status: string;
  date1: string;
  date2: string;
  project: string;
}

export interface Artwork {
  sku: string;
  artwork: string;
  status: string;
  date1: string;
  date2: string;
  project: string;
}

export interface ShootData {
  sku: string;
  shot: string;
  status: string;
  date1: string;
  date2: string;
  project: string;
}

export interface Shoot {
  time: string;
  assignee: string;
  description: string;
}

export interface DaySchedule {
  day: string;
  shoots: Shoot[];
}

export interface StatusCard {
  title: string;
  percentage: string;
  details: string[];
}

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private products = signal<Product[]>([
    { sku: 'SKU-101', product: 'Chanel Perfume 50ml', status: 'In Stock', date1: '26/02/10', date2: '26/02/15', project: 'PROJ-881' },
    { sku: 'SKU-102', product: 'Dior Lipstick Red', status: 'In Stock', date1: '26/02/11', date2: '26/02/15', project: 'PROJ-882' },
    { sku: 'SKU-103', product: 'Gucci Bloom 100ml', status: 'Not Received', date1: '26/02/14', date2: '26/02/16', project: 'PROJ-883' },
    { sku: 'SKU-104', product: 'Tom Ford Oud Wood', status: 'Damaged', date1: '26/02/12', date2: '26/02/16', project: 'PROJ-884' },
    { sku: 'SKU-105', product: 'YSL Libre Eau De Parfum', status: 'In Stock', date1: '26/02/09', date2: '26/02/17', project: 'PROJ-885' },
    { sku: 'SKU-106', product: 'Jo Malone Wood Sage', status: 'In Stock', date1: '26/02/10', date2: '26/02/17', project: 'PROJ-886' },
    { sku: 'SKU-107', product: 'Byredo Gypsy Water', status: 'Not Received', date1: '26/02/15', date2: '26/02/18', project: 'PROJ-887' },
    { sku: 'SKU-108', product: 'Le Labo Santal 33', status: 'In Stock', date1: '26/02/11', date2: '26/02/18', project: 'PROJ-888' },
    { sku: 'SKU-109', product: 'Maison Francis Baccarat', status: 'In Stock', date1: '26/02/12', date2: '26/02/19', project: 'PROJ-889' },
    { sku: 'SKU-110', product: 'Kilian Angels Share', status: 'Damaged', date1: '26/02/13', date2: '26/02/19', project: 'PROJ-890' },
  ]);

  private shots = signal<ShootData[]>([
    { sku: 'SHOT-001', shot: 'Hero Flatlay', status: 'In Stock', date1: '26/02/10', date2: '26/02/15', project: 'PROJ-881' },
    { sku: 'SHOT-002', shot: 'Lifestyle Context', status: 'In Stock', date1: '26/02/11', date2: '26/02/15', project: 'PROJ-882' },
    { sku: 'SHOT-003', shot: 'Product Close-up', status: 'Not Received', date1: '26/02/14', date2: '26/02/16', project: 'PROJ-883' },
    { sku: 'SHOT-004', shot: 'Group Shot', status: 'Damaged', date1: '26/02/12', date2: '26/02/16', project: 'PROJ-884' },
    { sku: 'SHOT-005', shot: 'Detail Focus', status: 'In Stock', date1: '26/02/09', date2: '26/02/17', project: 'PROJ-885' },
    { sku: 'SHOT-006', shot: 'Packaging Detail', status: 'In Stock', date1: '26/02/10', date2: '26/02/17', project: 'PROJ-886' },
    { sku: 'SHOT-007', shot: 'Hero Angle 1', status: 'Not Received', date1: '26/02/15', date2: '26/02/18', project: 'PROJ-887' },
    { sku: 'SHOT-008', shot: 'Hero Angle 2', status: 'In Stock', date1: '26/02/11', date2: '26/02/18', project: 'PROJ-888' },
    { sku: 'SHOT-009', shot: 'Ingredient Focus', status: 'In Stock', date1: '26/02/12', date2: '26/02/19', project: 'PROJ-889' },
    { sku: 'SHOT-010', shot: 'Bottle Reflection', status: 'Damaged', date1: '26/02/13', date2: '26/02/19', project: 'PROJ-890' },
  ]);

  private artworks = signal<Artwork[]>([
    { sku: 'ART-001', artwork: 'Social Media Banner', status: 'In Stock', date1: '26/02/10', date2: '26/02/15', project: 'PROJ-881' },
    { sku: 'ART-002', artwork: 'Email Campaign', status: 'In Stock', date1: '26/02/11', date2: '26/02/15', project: 'PROJ-882' },
    { sku: 'ART-003', artwork: 'Print Advertisement', status: 'Not Received', date1: '26/02/14', date2: '26/02/16', project: 'PROJ-883' },
    { sku: 'ART-004', artwork: 'Web Header', status: 'Damaged', date1: '26/02/12', date2: '26/02/16', project: 'PROJ-884' },
    { sku: 'ART-005', artwork: 'Product Label', status: 'In Stock', date1: '26/02/09', date2: '26/02/17', project: 'PROJ-885' },
  ]);

  private schedule = signal<DaySchedule[]>([
    {
      day: 'Today Mon, Mar 17',
      shoots: [
        { time: '9 AM', assignee: 'Alex R.', description: 'Hero Flatlay' },
        { time: '11 AM', assignee: 'Sam T.', description: 'Lifestyle Shot' },
      ]
    },
    {
      day: 'Tomorrow Tue, Mar 18',
      shoots: [
        { time: '10 AM', assignee: 'Jordan L.', description: 'Product Close-up' },
      ]
    },
    {
      day: 'Wed Mar 19',
      shoots: [
        { time: '2 PM', assignee: 'Casey M.', description: 'Group Shot' },
      ]
    },
    {
      day: 'Thu Mar 20',
      shoots: [
        { time: '1 PM', assignee: 'Riley P.', description: 'Detail Focus' },
      ]
    },
    {
      day: 'Fri Mar 21',
      shoots: [
        { time: '3 PM', assignee: 'Morgan K.', description: 'Final Review' },
      ]
    },
  ]);

  private statusCards = signal<StatusCard[]>([
    {
      title: 'Product Status',
      percentage: '80% Received',
      details: ['8/10 products received', 'Damaged: 2', 'At Risk: 5']
    },
    {
      title: 'Shoot Status',
      percentage: '60% Captured',
      details: ['6/10 shots captured', 'Budget Utilization: 40% 🟢', 'Out of Scope: 4']
    },
    {
      title: 'Retouch Status',
      percentage: '60% Complete',
      details: ['6/10 shots retouched', 'Budget Utilization: 30% 🟢', 'Out of Scope: 2', 'Pending Review: 3']
    },
    {
      title: 'Artwork Status',
      percentage: '20% Complete',
      details: ['1/5 layouts complete', 'Budget Utilization: 38% 🔴', 'Out of Scope: 2', 'Pending Review: 1']
    },
  ]);

  constructor() { }

  getProducts(): Product[] {
    return this.products();
  }

  getFilteredProducts(filter: string): Product[] {
    if (filter === 'All') return this.products();
    return this.products().filter(p => p.status === filter);
  }

  getShots(): ShootData[] {
    return this.shots();
  }

  getFilteredShots(filter: string): ShootData[] {
    if (filter === 'All') return this.shots();
    return this.shots().filter(s => s.status === filter);
  }

  getArtworks(): Artwork[] {
    return this.artworks();
  }

  getFilteredArtworks(filter: string): Artwork[] {
    if (filter === 'All') return this.artworks();
    return this.artworks().filter(a => a.status === filter);
  }

  getFilteredData(tab: string, filter: string): any[] {
    switch (tab) {
      case 'Products':
        return this.getFilteredProducts(filter);
      case 'Shots':
        return this.getFilteredShots(filter);
      case 'Artwork':
        return this.getFilteredArtworks(filter);
      default:
        return this.getFilteredProducts(filter);
    }
  }

  getSchedule(): DaySchedule[] {
    return this.schedule();
  }

  getStatusCards(): StatusCard[] {
    return this.statusCards();
  }
}
