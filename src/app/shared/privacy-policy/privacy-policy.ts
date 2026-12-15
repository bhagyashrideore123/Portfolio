import { Component } from '@angular/core';
import { Header } from '../header/header';
import { DatePipe } from '@angular/common';
import { TranslateDirective, TranslatePipe } from '@ngx-translate/core';
import { RouterLink } from '@angular/router';

/**
 * Privacy policy page.
 *
 * Shows the header, a back arrow (mobile view only) and the chapters of the
 * privacy policy. All texts come from the translation files (keys "privacy.*").
 */
@Component({
  imports: [Header,DatePipe,RouterLink, TranslatePipe, TranslateDirective],
  selector: 'app-privacy-policy',
  styleUrl: './privacy-policy.scss',
  templateUrl: './privacy-policy.html',
})
export class PrivacyPolicy {
  /** Today's date. It is not used in the template at the moment (the date comes from the translation file). */
  todaysDate:Date = new Date();
}