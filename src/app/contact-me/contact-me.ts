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
import { ToastService } from '../shared/toast.service';
/**
 * Creates a validator that rejects string values beginning with a space.
 *
 * Non-string values and strings without a leading space are considered valid.
 *
 * @returns A validator function that returns `{ noLeadingSpace: true }`
 * when the control value starts with a space, or `null` otherwise.
 */
export function noLeadingSpaceValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (typeof control.value === 'string' && control.value.startsWith(' ')) {
      return { noLeadingSpace: true };
    }
    return null;
  };
}

/**
 * Manages the contact form, validates its fields, and submits contact details
 * to the configured mail endpoint.
 *
 * The component uses a reactive Angular form and exposes submission status
 * to the `contact-me.html` template.
 */
@Component({
  imports: [ReactiveFormsModule, TranslatePipe, TranslateDirective, RouterLink],
  selector: 'app-contact-me',
  styleUrl: './contact-me.scss',
  templateUrl: './contact-me.html',
})
export class ContactMe {
  /** Stores the timer used to hide the success toast automatically. */
  private successToastTimeout?: ReturnType<typeof setTimeout>;

  /** Angular HTTP client used to send the contact form data. */
  http = inject(HttpClient);

  /** Form builder used to create the reactive contact form. */
  fb = inject(FormBuilder);

  /**
   * Relative URL of the PHP endpoint that processes contact form submissions.
   *
   * Keeping this path relative allows the site to work when deployed in a
   * subdirectory.
   */
  mailUrl = 'sendMail.php';

  /** Indicates that the latest form submission completed successfully. */
  //sentForm: boolean = false;

  /** Indicates that the latest form submission failed. */
  mailError: boolean = false;

  /** Indicates that a submission request is currently in progress. */
  sending: boolean = false;
  /** Indicates the toast service */
  toast = inject(ToastService);

  /**
   * Reactive contact form and its validation rules.
   *
   * The name, email, and message fields are required and reject leading
   * spaces. The message is limited to 200 characters, and the privacy policy
   * checkbox must be selected before the form can be submitted.
   */
  userForm = this.fb.group({
    name: ['', [Validators.required, noLeadingSpaceValidator()]],
    email: [
      '',
      [
        Validators.required,
        Validators.email,
        Validators.pattern('^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$'),
        noLeadingSpaceValidator(),
      ],
    ],
    message: ['', [Validators.required, Validators.maxLength(200), noLeadingSpaceValidator()]],
    policycheck: [false, Validators.requiredTrue],
  });

  /**
   * Validates and submits the contact form to the mail endpoint.
   *
   * Submission is skipped when the form is invalid or another request is
   * already in progress. On success, the form is reset and the success state
   * is displayed; on failure, the error state is displayed.
   *
   * @returns Nothing. The HTTP request is handled through its subscription.
   */
  formSubmit() {
    // Stop if the form is not valid or a request is already running.
    if (this.userForm.invalid || this.sending) {
      return;
    }

    // Only these 3 values are needed by sendMail.php.
    const { name, email, message } = this.userForm.value;

    this.sending = true;
    //this.sentForm = false;
    this.mailError = false;

    this.http.post(this.mailUrl, { name, email, message }).subscribe({
      next: (response) => {
        console.log('Email sent successfully:', response);
        this.sending = false;
        //this.sentForm = true;
        this.userForm.reset();
        this.toast.success('contact.sent_success');
      },
      error: (error) => {
        console.error('Email sending failed:', error);
        this.sending = false;
        this.mailError = true;
      },
    });
  }

  /**
   * Resets all contact form controls to their initial values.
   *
   * @returns Nothing.
   */
  formReset() {
    this.userForm.reset();
  }

  /**
   * Gets the email form control.
   *
   * @returns The email control, or `null` if it cannot be found.
   */
  get email() {
    return this.userForm.get('email');
  }

  /**
   * Determines whether the privacy policy validation error should be shown.
   *
   * The error is visible only after the checkbox has been touched and its
   * required validation has failed.
   *
   * @returns `true` when the privacy policy checkbox should display an error.
   */
  get showPolicyError(): boolean {
    const control = this.userForm.controls['policycheck'];
    return control.touched && !!control.errors?.['required'];
  }
}
