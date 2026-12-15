import { Component } from '@angular/core';
import { TranslateDirective, TranslatePipe, TranslateService } from '@ngx-translate/core';

/**
 * Displays the portfolio owner's testimonials and related project information.
 *
 * The component uses the Angular template in `about-me.html` and its styles
 * from `about-me.scss`.
 */
@Component({
  imports: [TranslatePipe, TranslateDirective],
  selector: 'app-about-me',
  styleUrl: './about-me.scss',
  templateUrl: './about-me.html',
})
export class AboutMe {
  /**
   * Testimonials displayed in the About Me section.
   *
   * Each entry contains the contributor's name, associated project,
   * testimonial quote, and LinkedIn profile URL.
   */
  aboutmeData = [
    {
      name: 'Oguz Akankan',
      project: 'Join',
      quote:
        'Bhagyashri had to develop, format and deliver content in collaboration with the team members. She is a reliable and friendly person.',
      linkedin: 'https://www.linkedin.com/in/oguz-akankan/',
    },
    {
      name: 'Andre Strauch',
      project: 'Join',
      quote:
        'Bhagyashri is a reliable and friendly person. Works in a structured way and write a clear code. I recommend her as a colleague.',
      linkedin: 'https://www.linkedin.com/',
    },
    {
      name: 'Sven Apel',
      project: 'Join',
      quote:
        'She is a trustworthy teamplayer and can cope with the stress of deadlines. Structured work and clear code.',
      linkedin: 'https://www.linkedin.com/in/sven-apel/',
    },
  ];
}