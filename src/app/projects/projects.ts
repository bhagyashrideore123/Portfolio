import {Tab, Tabs, TabList, TabPanel, TabContent} from '@angular/aria/tabs';
import { Component } from '@angular/core';
import { TranslateDirective, TranslatePipe, TranslateService } from '@ngx-translate/core';

/**
 * Projects section of the home page.
 *
 * Shows the projects "El Pollo Loco" and "Join" in two tabs. Each tab has the
 * project description, the technologies, a picture and the links to the live
 * version and to GitHub. All texts come from the translation files.
 */
@Component({
  imports: [Tabs, TabList, Tab, TabPanel, TabContent, TranslatePipe, TranslateDirective],
  standalone: true,
  selector: 'app-projects',
  styleUrl: './projects.scss',
  templateUrl: './projects.html',
})
export class Projects {}