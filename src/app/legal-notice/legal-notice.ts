import { DatePipe } from '@angular/common';
import { Component } from '@angular/core';
import { Header } from '../shared/header/header';
import { TranslateDirective, TranslatePipe, TranslateService } from '@ngx-translate/core';
import { RouterLink } from '@angular/router';


/**
 * Legal notice page: imprint (name, address, e-mail) and terms of use.
 * The page shows today's date at the bottom.
 */
@Component({
  imports: [DatePipe, Header, TranslatePipe, TranslateDirective, RouterLink],
  selector: 'app-legal-notice',
  styleUrl: './legal-notice.scss',
  templateUrl: './legal-notice.html',
})
export class LegalNotice {

/**
 * Today's date, shown at the bottom of the page.
 */
todaysDate:Date = new Date();
/**
 * Writes `todaysDate` to the browser console.
 */
constructor(){
}

}