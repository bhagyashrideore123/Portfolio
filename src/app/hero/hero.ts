import { Component, HostListener, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslateDirective, TranslatePipe, TranslateService } from '@ngx-translate/core';
import { AboutMe } from '../about-me/about-me';
import { BurgerMenu } from '../shared/burger-menu/burger-menu';
import { MenuService } from '../shared/menu.service';

/**
 * Hero section at the top of the home page: logo, name, role, social icons,
 * profile image and the scroll-down arrow. On small screens the burger menu
 * is shown on top of the profile image.
 */
@Component({
  imports: [RouterLink, TranslatePipe, TranslateDirective, AboutMe,BurgerMenu],
  selector: 'app-hero',
  styleUrl: './hero.scss',
  templateUrl: './hero.html',
})
export class Hero {
/**
 * Shared menu service. The template uses it to check if the mobile menu is open and to close it.
 */
menu = inject(MenuService);
/**
 * Not used in the template at the moment (the menu state comes from `menu`).
 */
BurgerMenu:boolean = false;

/**
 * Sets `BurgerMenu` to `true`. Not called from the template at the moment.
 */
setBurgerMenu()
{
  this.BurgerMenu = true;
}
  /**
   * Closes the mobile menu when the window gets wider than 1024px
   * (desktop layout), so the menu does not stay open.
   * Runs every time the browser window is resized.
   *
   * @param event The resize event; its target is the window.
   */
  @HostListener('window:resize', ['$event'])
  closeMenuOnDesktop(event: Event) {
    const width = (event.target as Window).innerWidth;
    if (width > 1024 && this.menu.isOpen()) {
      this.menu.close();
    }
  }
}