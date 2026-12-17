import { Component, inject } from '@angular/core';
import { TranslateDirective, TranslatePipe } from '@ngx-translate/core';
import { ToastService } from '../toast.service';

/**
 * Shows the current toast message of the `ToastService`.
 *
 * Place `<app-toast></app-toast>` once in `app.html`. After that every
 * component can call `ToastService` and the message appears on every page.
 */
@Component({
  imports: [TranslateDirective, TranslatePipe],
  selector: 'app-toast',
  styleUrl: './toast.scss',
  templateUrl: './toast.html',
})
export class Toast {
  /** Service that holds the current toast. The template reads `toastService.toast()`. */
  toastService = inject(ToastService);
}
