import { expect, test } from '@playwright/test';

const EXPECTED_EXTERNAL_LINKS = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/thomas-lamirault/' },
  { label: 'GitHub SoFa', href: 'https://github.com/ThomasLamirault/sofa' },
  { label: 'MobyGames', href: 'https://www.mobygames.com/person/1995926/thomas-lamirault/' },
  { label: 'Patreon', href: 'https://www.patreon.com/c/ThomasLamirault' },
] as const;

test.describe('Personal Showcase E2E', () => {
  test('loads with zero console/page errors, renders all four Chapters, and has no horizontal overflow', async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];

    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        consoleErrors.push(msg.text());
      }
    });
    page.on('pageerror', (err) => {
      pageErrors.push(err.message);
    });

    await page.goto('/');

    // All 4 Chapters render and are reachable via floating Chapter navigation
    const nav = page.getByRole('navigation', { name: /chapter navigation/i });
    await expect(nav).toBeVisible();

    for (const chapter of [
      { navLabel: 'Profile', chapterId: 'profile' },
      { navLabel: 'SoFa', chapterId: 'sofa' },
      { navLabel: 'Credits', chapterId: 'credits' },
      { navLabel: 'Support', chapterId: 'patronage' },
    ]) {
      const link = nav.getByRole('link', { name: chapter.navLabel });
      await expect(link).toHaveAttribute('href', `#${chapter.chapterId}`);
      await link.click();

      const chapterLandmark = page.locator(`section#${chapter.chapterId}`);
      await expect(chapterLandmark).toBeVisible();
    }

    // Check zero horizontal viewport overflow
    const hasHorizontalOverflow = await page.evaluate(() => {
      return document.documentElement.scrollWidth > document.documentElement.clientWidth;
    });
    expect(hasHorizontalOverflow).toBe(false);

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
  });

  test('renders all four official external platform links with exact href and rel="noopener noreferrer"', async ({
    page,
  }) => {
    await page.goto('/');

    for (const expected of EXPECTED_EXTERNAL_LINKS) {
      const matchingLinks = page.locator(`a[href="${expected.href}"]`);
      const count = await matchingLinks.count();
      expect(count, `Expected at least one link for ${expected.label}`).toBeGreaterThanOrEqual(1);

      for (let i = 0; i < count; i += 1) {
        const link = matchingLinks.nth(i);
        await expect(link).toHaveAttribute('target', '_blank');
        await expect(link).toHaveAttribute('rel', 'noopener noreferrer');
      }
    }
  });

  test('executes the Trigger Build flow in the SoFa Factory Scene and reaches Deployed to Vercel ✓', async ({
    page,
  }) => {
    await page.goto('/#sofa');

    const triggerButton = page.getByRole('button', { name: /trigger build/i });
    await triggerButton.scrollIntoViewIfNeeded();
    await expect(triggerButton).toBeVisible();
    await triggerButton.click();

    const status = page.locator('#sofa [role="status"]');
    await expect(status).toHaveAttribute('data-build-state', 'deployed', { timeout: 10_000 });
    await expect(status).toContainText('Deployed to Vercel ✓');
  });

  test('renders cleanly under prefers-reduced-motion: reduce without breaking interactive controls', async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');

    // Verify all 4 Chapters are visible and interactive Factory Scene still works
    await expect(page.locator('section#profile')).toBeVisible();
    await expect(page.locator('section#sofa')).toBeVisible();
    await expect(page.locator('section#credits')).toBeVisible();
    await expect(page.locator('section#patronage')).toBeVisible();

    const testStageButton = page.locator('#sofa').getByRole('button', { name: /test/i });
    await testStageButton.scrollIntoViewIfNeeded();
    await testStageButton.click();
    await expect(testStageButton).toHaveAttribute('aria-pressed', 'true');

    const triggerButton = page.locator('#sofa').getByRole('button', { name: /trigger build/i });
    await triggerButton.click();

    const status = page.locator('#sofa [role="status"]');
    await expect(status).toHaveAttribute('data-build-state', 'deployed', { timeout: 10_000 });
    await expect(status).toContainText('Deployed to Vercel ✓');

    const hasHorizontalOverflow = await page.evaluate(() => {
      return document.documentElement.scrollWidth > document.documentElement.clientWidth;
    });
    expect(hasHorizontalOverflow).toBe(false);
  });
});
