import { Component, HostListener, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslateDirective, TranslatePipe, TranslateService } from '@ngx-translate/core';
import { AboutMe } from '../about-me/about-me';
import { BurgerMenu } from '../shared/burger-menu/burger-menu';
import { MenuService } from '../shared/menu.service';

@Component({
  imports: [RouterLink, TranslatePipe, TranslateDirective, AboutMe,BurgerMenu],
  selector: 'app-hero',
  styleUrl: './hero.scss',
  templateUrl: './hero.html',
})
export class Hero {
menu = inject(MenuService);
BurgerMenu:boolean = false;

setBurgerMenu()
{
  this.BurgerMenu = true;
}
// runs every time the browser window is resized
  @HostListener('window:resize', ['$event'])
  closeMenuOnDesktop(event: Event) {
    const width = (event.target as Window).innerWidth;
    if (width > 1024 && this.menu.isOpen()) {
      this.menu.close();
    }
  }
}
