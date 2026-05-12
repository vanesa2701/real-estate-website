import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RevealDirective } from '../../shared/reveal/reveal.directive';

interface ApartmentSize {
  size: number; // m²
  group: 'ground' | 'mid' | 'upper';
}

@Component({
  selector: 'app-residences',
  standalone: true,
  imports: [CommonModule, RouterLink, RevealDirective],
  templateUrl: './residences.html',
  styleUrl: './residences.css'
})
export class ResidencesPage {
  protected readonly activeFilter = signal<'all' | 'ground' | 'mid' | 'upper'>('all');

  // All sizes taken directly from the design report floor plans:
  // Ground floor: 45, 67, 48, 42, 85, 49, 85 m²
  // Floors 1–11: 88, 89, 122, 82, 66, 110 m²
  // Floors 12–16: 94, 104, 125, 71, 52 m²
  protected readonly apartments: ApartmentSize[] = [
    { size: 42, group: 'ground' },
    { size: 45, group: 'ground' },
    { size: 48, group: 'ground' },
    { size: 49, group: 'ground' },
    { size: 67, group: 'ground' },
    { size: 85, group: 'ground' },
    { size: 85, group: 'ground' },
    { size: 66, group: 'mid' },
    { size: 82, group: 'mid' },
    { size: 88, group: 'mid' },
    { size: 89, group: 'mid' },
    { size: 110, group: 'mid' },
    { size: 122, group: 'mid' },
    { size: 52, group: 'upper' },
    { size: 71, group: 'upper' },
    { size: 94, group: 'upper' },
    { size: 104, group: 'upper' },
    { size: 125, group: 'upper' }
  ];

  protected readonly groupLabels: Record<ApartmentSize['group'], string> = {
    ground: 'Ground level',
    mid: 'Floors 1 — 11',
    upper: 'Floors 12 — 16'
  };

  protected get visibleApartments(): ApartmentSize[] {
    const filter = this.activeFilter();
    if (filter === 'all') return this.apartments;
    return this.apartments.filter((a) => a.group === filter);
  }

  protected setFilter(f: 'all' | 'ground' | 'mid' | 'upper'): void {
    this.activeFilter.set(f);
  }
}
