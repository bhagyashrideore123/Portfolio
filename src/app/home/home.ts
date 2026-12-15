import { Component } from '@angular/core';
import { Hero } from '../hero/hero';
import { Header } from '../shared/header/header';
import { Footer } from '../shared/footer/footer';
import { WhyMe } from '../why-me/why-me';
import { ContactMe } from '../contact-me/contact-me';
import { MySkills } from '../my-skills/my-skills';
import { AboutMe } from '../about-me/about-me';
import { Projects } from '../projects/projects';

/**
 * Main home page component.
 *
 * Imports and displays the individual sections that make up
 * the portfolio's home page.
 */
@Component({
  // Standalone components used in the home page template.
  imports: [
    Hero,
    Header,
    Footer,
    WhyMe,
    ContactMe,
    MySkills,
    AboutMe,
    Projects
  ],

  // Custom HTML selector for this component.
  selector: 'app-home',

  // Stylesheet applied to the home page.
  styleUrl: './home.scss',

  // HTML template containing the home page sections.
  templateUrl: './home.html',
})
export class Home {}