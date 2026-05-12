import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RevealDirective } from '../../shared/reveal/reveal.directive';

interface ContactForm {
  name: string;
  email: string;
  phone: string;
  interest: string;
  message: string;
}

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule, RevealDirective],
  templateUrl: './contact.html',
  styleUrl: './contact.css'
})
export class ContactPage {
  protected readonly submitted = signal(false);

  protected form: ContactForm = {
    name: '',
    email: '',
    phone: '',
    interest: 'A residence',
    message: ''
  };

  protected onSubmit(): void {
    // In a real app this would POST to a backend.
    // For now, simulate a successful submission.
    if (!this.form.name || !this.form.email) return;
    this.submitted.set(true);
  }

  protected reset(): void {
    this.submitted.set(false);
    this.form = {
      name: '',
      email: '',
      phone: '',
      interest: 'A residence',
      message: ''
    };
  }
}
