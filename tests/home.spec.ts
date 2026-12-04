import { test, expect, type Page } from '@playwright/test'

async function openMobileNavIfNeeded(page: Page) {
  const openMenu = page.getByRole('button', { name: 'Open menu' })
  if (await openMenu.isVisible()) {
    await openMenu.click()
  }
}

test.describe('Home Page', () => {
  test('should load the current title, headings and navigation', async ({ page }) => {
    await page.goto('/')

    await expect(page).toHaveTitle('Business Websites & Custom Software | NRG')

    await expect(page.getByRole('heading', { level: 1, name: /Business websites\s+and web apps/ })).toBeVisible()
    await expect(page.getByText('Nikolay Goranov · Full-stack developer in Sofia', { exact: true })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Technical Skills' })).toHaveCount(0)
    await expect(page.getByText('Hackathons Completed', { exact: true })).toHaveCount(0)
    await expect(page.getByRole('heading', { name: 'Featured Work' })).toBeVisible()

    await expect(page.getByRole('link', { name: 'View My Work' })).toBeVisible()
    await expect(page.getByRole('link', { name: 'Get In Touch' }).first()).toBeVisible()

    await openMobileNavIfNeeded(page)
    await expect(page.getByRole('link', { name: 'Projects', exact: true }).first()).toBeVisible()
    await expect(page.getByRole('link', { name: 'About', exact: true }).first()).toBeVisible()
    await expect(page.getByRole('link', { name: 'Contact', exact: true }).first()).toBeVisible()
  })

  test('should expose the Event Hub case study and its demo link', async ({ page }) => {
    await page.goto('/projects')
    await expect(page.getByRole('link', { name: 'Open Event Management Hub project details' })).toBeVisible()
    await page.goto('/projects/event-hub')
    await expect(page.getByRole('heading', { name: 'Event Management Hub' }).first()).toBeVisible()
    await expect(page.locator('a[href="https://nrg-event-hub.vercel.app"]').first()).toBeVisible()
  })

  test('should be readable at mobile, tablet and desktop widths', async ({ page }) => {
    await page.goto('/')

    for (const size of [
      { width: 375, height: 667 },
      { width: 768, height: 1024 },
      { width: 1920, height: 1080 },
    ]) {
      await page.setViewportSize(size)
      await expect(page.getByRole('heading', { level: 1, name: /Business websites\s+and web apps/ })).toBeVisible()
      await expect(page.getByText('Nikolay Goranov · Full-stack developer in Sofia', { exact: true })).toBeVisible()
    }
  })
})
