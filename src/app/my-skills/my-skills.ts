import { Component } from '@angular/core';
import { TranslateDirective, TranslatePipe, TranslateService } from '@ngx-translate/core';

/**
 * Defines the structure of a skill or technology.
 */
interface Skill {
  /** Display name of the skill or technology. */
  name: string;

  /** Path to the icon representing the skill. */
  icon: string;
}

/**
 * Component displaying technical skills and technologies
 * currently being learned.
 */
@Component({
  // Pipes and directives used in the component template.
  imports: [TranslatePipe, TranslateDirective],

  // Custom HTML selector for this component.
  selector: 'app-my-skills',

  // Stylesheet applied to the skills section.
  styleUrl: './my-skills.scss',

  // HTML template containing the skills section.
  templateUrl: './my-skills.html',
})
export class MySkills {

  /** List of skills and technologies already acquired. */
  skills: Skill[] = [
    { name: 'Angular', icon: 'assets/fonts/images/icons/Icons.svg' },
    { name: 'TypeScript', icon: 'assets/fonts/images/icons/Icons (1).svg' },
    { name: 'JavaScript', icon: 'assets/fonts/images/icons/Icons (2).svg' },
    { name: 'HTML', icon: 'assets/fonts/images/icons/Icons (3).svg' },
    { name: 'CSS', icon: 'assets/fonts/images/icons/css.svg' },
    { name: 'REST-API', icon: 'assets/fonts/images/icons/Api.svg' },
    { name: 'Supabase', icon: 'assets/fonts/images/icons/Supabase.svg' },
    { name: 'Git', icon: 'assets/fonts/images/icons/git.svg' },
    { name: 'Material Design', icon: 'assets/fonts/images/icons/materialdesign.svg' },
    { name: 'Scrum', icon: 'assets/fonts/images/icons/scrum.svg' },
  ];

  /** List of technologies currently being learned. */
  learning: Skill[] = [
    { name: 'React', icon: 'assets/fonts/images/icons/React.svg' },
    { name: 'Vue.js', icon: 'assets/fonts/images/icons/Vue Js.svg' },
  ];
}