import { Injectable, signal } from '@angular/core';

/**
 * Keeps the state of the mobile menu (open or closed).
 * The header (burger button) and the burger menu share this state.
 */
@Injectable({ providedIn: 'root' })
export class MenuService {
    /** `true` while the mobile menu is open. */
    isOpen = signal(false);

    /** Opens the menu if it is closed and closes it if it is open. */
    toggle(): void {
        this.isOpen.update(open => !open);
    }

    /** Closes the menu. */
    close(): void {
        this.isOpen.set(false);
    }
}