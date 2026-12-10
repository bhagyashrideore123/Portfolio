import { Component, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  ValidatorFn,
  Validators,
} from '@angular/forms';
import { RouterLink } from '@angular/router';
import { TranslateDirective, TranslatePipe } from '@ngx-translate/core';

export function noLeadingSpaceValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (typeof control.value === 'string' && control.value.startsWith(' ')) {
      return { noLeadingSpace: true };
    }
    return null;
  };
}

@Component({
  imports: [ReactiveFormsModule, TranslatePipe, TranslateDirective, RouterLink],
  selector: 'app-contact-me',
  styleUrl: './contact-me.scss',
  templateUrl: './contact-me.html',
})
export class ContactMe {
  http = inject(HttpClient);
  fb = inject(FormBuilder);

  // Path of your PHP file. It is in public/assets/sendMail.php, so after "ng build" it is in assets/sendMail.php.
  // No "/" at the start: then it also works when the site is in a folder like /portfolio/.
  mailUrl = 'sendMail.php';

  sentForm: boolean = false; // true after the e-mail was sent
  mailError: boolean = false; // true if sending did not work
  sending: boolean = false; // true while the request is running (button is disabled)

  userForm = this.fb.group({
    name: ['', [Validators.required, noLeadingSpaceValidator()]],
    email: [
      '',
      [
        Validators.required,
        Validators.email,
        Validators.pattern('^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,4}$'),
        noLeadingSpaceValidator(),
      ],
    ],
    message: ['', [Validators.required, Validators.maxLength(200), noLeadingSpaceValidator()]],
    policycheck: [false, Validators.requiredTrue],
  });

  formSubmit() {
    // stop if the form is not valid or a request is already running
    if (this.userForm.invalid || this.sending) {
      return;
    }

    // only these 3 values are needed by sendMail.php
    const { name, email, message } = this.userForm.value;

    this.sending = true;
    this.sentForm = false;
    this.mailError = false;

    this.http.post(this.mailUrl, { name, email, message }).subscribe({
      next: (response) => {
        console.log('Email sent successfully:', response);
        this.sending = false;
        this.sentForm = true;
        this.userForm.reset();
      },
      error: (error) => {
        console.error('Email sending failed:', error);
        this.sending = false;
        this.mailError = true;
      },
    });
  }

  formReset() {
    this.userForm.reset();
  }

  get email() {
    return this.userForm.get('email');
  }
  get showPolicyError(): boolean {
    const control = this.userForm.controls['policycheck'];
    return control.touched && !!control.errors?.['required'];
  }
}
