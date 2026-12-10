import { Component } from '@angular/core';
import { Header } from '../header/header';
import { DatePipe } from '@angular/common';
import { TranslateDirective, TranslatePipe } from '@ngx-translate/core';

@Component({
  imports: [Header,DatePipe, TranslatePipe, TranslateDirective],
  selector: 'app-privacy-policy',
  styleUrl: './privacy-policy.scss',
  templateUrl: './privacy-policy.html',
})
export class PrivacyPolicy {
  todaysDate:Date = new Date();
}
