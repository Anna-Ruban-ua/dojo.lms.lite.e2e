import { BaseComponent } from '../BaseComponent';

export class HeaderComponentLocators extends BaseComponent {
  readonly dashboardLink = this.root.getByRole('link', {
    name: 'Моє навчання',
  });
  readonly adminCoursesLink = this.root.getByRole('link', {
    name: 'Керування курсами',
  });
  readonly signOutButton = this.root.getByRole('button', { name: 'Вийти' });
}
