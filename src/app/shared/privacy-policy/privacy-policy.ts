import { Component } from '@angular/core';
import { Header } from '../header/header';
import { DatePipe } from '@angular/common';

@Component({
  imports: [Header,DatePipe],
  selector: 'app-privacy-policy',
  styleUrl: './privacy-policy.scss',
  templateUrl: './privacy-policy.html',
})
export class PrivacyPolicy {
  todaysDate:Date = new Date();
}
