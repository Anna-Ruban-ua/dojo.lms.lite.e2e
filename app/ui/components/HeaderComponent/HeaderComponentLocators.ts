import { BaseComponent } from '../BaseComponent';

export class HeaderComponentLocators extends BaseComponent {
  readonly adminCoursesLink = this.root.getByRole('link', {
    name: 'Керування курсами',
  });
  readonly signOutButton = this.root.getByRole('button', { name: 'Вийти' });
}
