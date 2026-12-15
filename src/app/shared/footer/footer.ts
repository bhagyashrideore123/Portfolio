import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslateDirective, TranslatePipe, TranslateService } from '@ngx-translate/core';


/**
 * Footer of the website.
 *
 * Shows the legal notice link with the copyright text, the logo and the
 * links to GitHub, e-mail and LinkedIn. In the mobile view the footer is
 * fixed to the bottom of the screen (see footer.scss).
 */
@Component({
  imports: [RouterLink, TranslatePipe, TranslateDirective],
  selector: 'app-footer',
  styleUrl: './footer.scss',
  templateUrl: './footer.html',
})
export class Footer {
  
}
