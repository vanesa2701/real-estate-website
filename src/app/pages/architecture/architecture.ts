import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RevealDirective } from '../../shared/reveal/reveal.directive';

@Component({
  selector: 'app-architecture',
  standalone: true,
  imports: [CommonModule, RouterLink, RevealDirective],
  templateUrl: './architecture.html',
  styleUrl: './architecture.css'
})
export class ArchitecturePage {}
