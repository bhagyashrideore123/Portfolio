import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslateDirective, TranslatePipe, TranslateService } from '@ngx-translate/core';
import { MenuService } from '../menu.service';

/**
 * Menu for the mobile view.
 *
 * Shows the links to the sections (Why me, Skills, Projects, Contact)
 * and the language switch (DE / EN). It is only shown while the menu is open
 * (see `MenuService.isOpen()`), and a click on a link or a language closes it.
 */
@Component({
  imports: [RouterLink, TranslatePipe, TranslateDirective],
  selector: 'app-burger-menu',
  styleUrl: './burger-menu.scss',
  templateUrl: './burger-menu.html',
})
export class BurgerMenu {
  /** Translation service. It changes the language of the whole website. */
  private translate = inject(TranslateService);
  /** Shared menu state. Used here to close the menu after a click. */
  menu = inject(MenuService);

  /** Label for the English button (not used in the template at the moment). */
  english = 'EN';
  /** Label for the German button (not used in the template at the moment). */
  german = 'DE';

  /**
   * Changes the language of the whole website.
   *
   * @param language - Language code: 'de' for German or 'en' for English.
   */
  useLanguage(language: string): void {
    this.translate.use(language);
  }

  
}