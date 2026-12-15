import { Component } from '@angular/core';
import { TranslateDirective, TranslatePipe, TranslateService } from '@ngx-translate/core';

/**
 * "Why me" section of the home page.
 *
 * Shows an icon with a short text, a second text block and a button that
 * jumps to the contact section (the button is hidden on small screens).
 * All texts come from the translation files.
 */
@Component({
  imports: [TranslatePipe, TranslateDirective],
  selector: 'app-why-me',
  styleUrl: './why-me.scss',
  templateUrl: './why-me.html',
})
export class WhyMe {
}