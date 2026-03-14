// utils/wait.util.ts
import { Page } from '@playwright/test';

export async function waitForERPNextReady(page: Page) {
  await page.waitForLoadState('networkidle');
}
