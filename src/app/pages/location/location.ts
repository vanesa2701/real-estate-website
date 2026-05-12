import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RevealDirective } from '../../shared/reveal/reveal.directive';

@Component({
  selector: 'app-location',
  standalone: true,
  imports: [CommonModule, RouterLink, RevealDirective],
  templateUrl: './location.html',
  styleUrl: './location.css'
})
export class LocationPage {}
