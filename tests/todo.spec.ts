import { expect, test } from '@playwright/test';

// React、Vue、Angular 三个示例用同一份用例，改的时候一起改。
test('新增、完成、删除，刷新后数据还在', async ({ page }) => {
  const errors: Error[] = [];
  page.on('pageerror', error => errors.push(error));

  const input = page.getByPlaceholder('What needs to be done?');
  const items = page.locator('.todo-list li');
  const titles = items.locator('span');
  const item = (title: string) => items.filter({ hasText: title });

  await page.goto('/');
  for (const title of ['first', 'second', 'third']) {
    await input.fill(title);
    await input.press('Enter');
    await expect(item(title)).toBeVisible();
    await expect(input).toHaveValue('');
  }
  await expect(titles).toHaveText(['third', 'second', 'first']);

  await item('third').getByRole('checkbox').click();
  await expect(titles).toHaveText(['second', 'first', 'third']);

  await item('second').getByRole('button').click();
  await expect(titles).toHaveText(['first', 'third']);

  await page.reload();
  await expect(titles).toHaveText(['first', 'third']);
  await expect(item('first').getByRole('checkbox')).not.toBeChecked();
  await expect(item('third').getByRole('checkbox')).toBeChecked();
  expect(errors).toEqual([]);
});
