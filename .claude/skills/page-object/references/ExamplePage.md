# Example: catalog page with a course card component

This is the reference pattern. If existing files differ from it, follow this example.

## Page locators

```ts
import { type Locator } from '@playwright/test';
import { BaseLocator } from '../BaseLocator';

export class CatalogPageLocators extends BaseLocator {
  readonly catalogHeader: Locator = this.page.getByRole('heading', {
    name: 'Курси',
    level: 1,
  });
  readonly searchInput: Locator = this.page.getByRole('searchbox', {
    name: 'Пошук',
  });
  readonly categorySelect: Locator = this.page.getByLabel('Категорія');
  readonly searchButton: Locator = this.page.getByRole('button', {
    name: 'Знайти',
  });
  readonly courseCards: Locator = this.page.getByRole('article');
  readonly emptyMessage: Locator = this.page.getByText('Курсів не знайдено');

  readonly courseCardByTitle = (title: string): Locator =>
    this.courseCards.filter({
      has: this.page.getByRole('heading', { name: title, exact: true }),
    });
}
```

## Page

```ts
import { expect } from '@playwright/test';
import { CourseCardComponent } from '../../components';
import { BasePage } from '../BasePage';
import { CatalogPageLocators } from './CatalogPageLocators';

export class CatalogPage extends BasePage {
  readonly url = '/courses';
  readonly locators: CatalogPageLocators = new CatalogPageLocators(this.page);

  async search(query: string) {
    await this.locators.searchInput.fill(query);
    await this.locators.searchButton.click();
  }

  async filterByCategory(category: string) {
    await this.locators.categorySelect.selectOption(category);
    await this.locators.searchButton.click();
  }

  courseCardByTitle(title: string): CourseCardComponent {
    return new CourseCardComponent(this.locators.courseCardByTitle(title));
  }

  async expectOnlyCourse(title: string): Promise<void> {
    await expect(
      this.locators.courseCards,
      `catalog should show only "${title}"`,
    ).toHaveCount(1);
    await expect(this.courseCardByTitle(title).locators.title).toHaveText(
      title,
    );
  }

  async expectNoCourses(): Promise<void> {
    await expect(
      this.locators.courseCards,
      'catalog should be empty',
    ).toHaveCount(0);
    await expect(this.locators.emptyMessage).toHaveText(
      'Курсів не знайдено. Спробуйте інший запит.',
    );
  }
}
```

## Component

```ts
import { type Locator } from '@playwright/test';
import { BaseComponent } from '../BaseComponent';

export class CourseCardComponentLocators extends BaseComponent {
  readonly title: Locator = this.root.getByRole('heading', { level: 2 });
  readonly openLink: Locator = this.root.getByRole('link', {
    name: 'Відкрити →',
  });
}
```

```ts
import { BaseComponent } from '../BaseComponent';
import { CourseCardComponentLocators } from './CourseCardComponentLocators';

export class CourseCardComponent extends BaseComponent {
  readonly locators = new CourseCardComponentLocators(this.root);

  async open() {
    await this.locators.openLink.click();
  }
}
```

## Page with a native dialog

```ts
export class AdminCoursePage extends BasePage {
  readonly url = '/admin/courses';
  readonly locators: AdminCoursePageLocators = new AdminCoursePageLocators(
    this.page,
  );
  readonly settingsForm = new CourseFormComponent(this.locators.settingsForm);
  readonly confirmDialog = new ConfirmDialog(this.page);

  async deleteCourse(): Promise<string> {
    const dialogMessage = this.confirmDialog.acceptNext();
    await this.locators.deleteButton.click();
    return dialogMessage;
  }
}
```

## Registration

```ts
export { CatalogPage } from './CatalogPage/CatalogPage';
```

```ts
type PagesFixtures = {
  catalogPage: CatalogPage;
};

export const test = base.extend<PagesFixtures>({
  catalogPage: async ({ page }, use) => {
    await use(new CatalogPage(page));
  },
});
```

## Usage in a test

```ts
test(
  '[E2E-0403] Search by title shows only the matching course',
  { tag: '@guest' },
  async ({ catalogPage, publishedCourse }) => {
    await catalogPage.open();
    await catalogPage.search(publishedCourse.title);

    await catalogPage.expectOnlyCourse(publishedCourse.title);
  },
);
```
