import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslateDirective, TranslatePipe, TranslateService } from '@ngx-translate/core';
import { MenuService } from '../menu.service';


/**
 * Header of the website.
 *
 * On desktop it shows the logo, the links to the sections and the language switch.
 * Up to 1024px width it shows the mobile header with the logo and the burger button,
 * which opens and closes the mobile menu.
 */
@Component({
  imports: [RouterLink, TranslatePipe, TranslateDirective],
  selector: 'app-header',
  styleUrl: './header.scss',
  templateUrl: './header.html',
})
export class Header {
  /** Translation service. It changes the language of the whole website. */
  private translate = inject(TranslateService);
  /** Shared menu state. The burger button uses it to open and close the mobile menu. */
  menu = inject(MenuService);
  /** Text of the English button in the language switch. */
  english = 'EN';
  /** Text of the German button in the language switch. */
  german = 'DE';

  /**
   * Menu link that is highlighted: 'why-me', 'skills', 'projects' or 'contact'.
   * It is set by a click on a link in header.html.
   */
  activeLink = 'de';        
  /** Language that is highlighted in the language switch: 'de' or 'en'. */
  activeLang = 'en';    

  /**
   * Changes the language of the whole website and highlights the chosen language.
   *
   * @param language - Language code: 'de' for German or 'en' for English.
   */
  useLanguage(language: string): void {
    this.translate.use(language);
    if(language === "en")
    {
    this.activeLang = "en"
    }else{
    this.activeLang = "de"
    }
  }
}