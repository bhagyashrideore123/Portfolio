import { Injectable, signal } from '@angular/core';

/** Kind of toast message. It decides the color of the toast. */
export type ToastType = 'success' | 'error';

/** One toast message. */
export interface ToastMessage {
  /** Text to show, or a translation key (for example `'contact.sent_success'`). */
    message: string;
    /** `'success'` (default color) or `'error'` (red). */
    type: ToastType;
}

/**
 * Shows short toast messages (for example after the contact form was sent).
 *
 * The service only keeps the current message. The `Toast` component, which
 * stands once in `app.html`, shows it and the service hides it again after
 * a few seconds.
 *
 * Example:
 * ```ts
 * toast = inject(ToastService);
 * this.toast.success('contact.sent_success');
 * ```
 */
@Injectable({ providedIn: 'root' })
export class ToastService {
  /** The toast that is shown right now, or `null` when no toast is shown. */
  toast = signal<ToastMessage | null>(null);

  /** Timer that hides the toast automatically. */
  private timeoutId?: ReturnType<typeof setTimeout>;

  /**
   * Shows a toast and hides it automatically after `duration` milliseconds.
   * A toast that is still visible is replaced by the new one.
   *
   * @param message Text or translation key to show.
   * @param type `'success'` or `'error'`. Default: `'success'`.
   * @param duration Time in milliseconds until the toast disappears. Default: 3500.
   */
  show(message: string, type: ToastType = 'success', duration: number = 3500) {
    clearTimeout(this.timeoutId);
    this.toast.set({ message, type });
    this.timeoutId = setTimeout(() => this.close(), duration);
  }

  /**
   * Shows a success toast.
   *
   * @param message Text or translation key to show.
   * @param duration Optional time in milliseconds until the toast disappears.
   */
  success(message: string, duration?: number) {
    this.show(message, 'success', duration);
  }

  /**
   * Shows an error toast.
   *
   * @param message Text or translation key to show.
   * @param duration Optional time in milliseconds until the toast disappears.
   */
  error(message: string, duration?: number) {
    this.show(message, 'error', duration);
  }

  /** Hides the toast right away and stops the timer. */
  close() {
    clearTimeout(this.timeoutId);
    this.toast.set(null);
  }
}