import { CommonModule } from '@angular/common';
import {
  Component,
  OnDestroy,
  OnInit,
  PLATFORM_ID,
  inject,
  signal
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { RouterLink } from '@angular/router';
import { RevealDirective } from '../../shared/reveal/reveal.directive';

interface Highlight {
  eyebrow: string;
  title: string;
  text: string;
  image: string;
  link: string;
  linkLabel: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, RevealDirective],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class HomePage implements OnInit, OnDestroy {
  private readonly platformId = inject(PLATFORM_ID);

  protected readonly activeSlide = signal(0);

  protected readonly heroSlides: string[] = [
    '/images/01.png',
    '/images/06.jpg',
    '/images/02.png',
    '/images/05.jpg'
  ];

  protected readonly highlights: Highlight[] = [
    {
      eyebrow: 'The Residences',
      title: 'Homes shaped by terraces and light',
      text:
        'A curated collection of apartments ranging from 42 to 125 m², each designed to maximize natural light, ventilation, and panoramic views over the Adriatic.',
      image: '/images/08.png',
      link: '/residences',
      linkLabel: 'View residences'
    },
    {
      eyebrow: 'The Architecture',
      title: 'A sculptural tower rising from the coast',
      text:
        'Inspired by the elegance of sailing vessels, the tower steps back as it ascends — terraces cascading like decks, vertical elements rising like masts.',
      image: '/images/05.jpg',
      link: '/architecture',
      linkLabel: 'Discover the design'
    },
    {
      eyebrow: 'The Setting',
      title: 'Shëngjin — Albania’s Adriatic gem',
      text:
        'A Mediterranean climate, hours of daylight, sea breezes, and a coastline between port heritage and modern hospitality. Just 70 km from Tirana International Airport.',
      image: '/images/06.jpg',
      link: '/location',
      linkLabel: 'Explore the location'
    }
  ];

  private autoSlideId: ReturnType<typeof setInterval> | null = null;

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.startAutoSlide();
    }
  }

  ngOnDestroy(): void {
    this.stopAutoSlide();
  }

  protected nextSlide(): void {
    this.activeSlide.update((i) =>
      i === this.heroSlides.length - 1 ? 0 : i + 1
    );
    this.restartAutoSlide();
  }

  protected previousSlide(): void {
    this.activeSlide.update((i) =>
      i === 0 ? this.heroSlides.length - 1 : i - 1
    );
    this.restartAutoSlide();
  }

  protected goToSlide(index: number): void {
    this.activeSlide.set(index);
    this.restartAutoSlide();
  }

  private startAutoSlide(): void {
    this.autoSlideId = setInterval(() => {
      this.activeSlide.update((i) =>
        i === this.heroSlides.length - 1 ? 0 : i + 1
      );
    }, 6000);
  }

  private stopAutoSlide(): void {
    if (this.autoSlideId !== null) {
      clearInterval(this.autoSlideId);
      this.autoSlideId = null;
    }
  }

  private restartAutoSlide(): void {
    this.stopAutoSlide();
    this.startAutoSlide();
  }
}
