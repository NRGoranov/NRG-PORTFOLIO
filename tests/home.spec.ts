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

    await expect(page).toHaveTitle('Nikolay Goranov — Full-Stack Developer')

    await expect(page.getByRole('heading', { level: 1, name: /Nikolay\s+Goranov/ })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Full-Stack Developer' })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Technical Skills' })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Featured Work' })).toBeVisible()

    await expect(page.getByRole('link', { name: 'View My Work' })).toBeVisible()
    await expect(page.getByRole('link', { name: 'Get In Touch' }).first()).toBeVisible()

    await openMobileNavIfNeeded(page)
    await expect(page.getByRole('link', { name: 'Projects', exact: true }).first()).toBeVisible()
    await expect(page.getByRole('link', { name: 'About', exact: true }).first()).toBeVisible()
    await expect(page.getByRole('link', { name: 'Contact', exact: true }).first()).toBeVisible()
  })

  test('should search projects from the projects page', async ({ page }) => {
    await page.goto('/projects')

    await page.getByRole('button', { name: 'Toggle project search' }).click()
    const searchInput = page.getByPlaceholder('Search projects, tags, tech...')
    await expect(searchInput).toBeVisible()
    await searchInput.fill('matcha')

    await expect(page.getByRole('link', { name: 'Open Matcha Shop Sofia project details' })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'No projects found' })).toHaveCount(0)

    await searchInput.fill('zzzx-no-such-project-999')
    await expect(page.getByRole('heading', { name: 'No projects found' })).toBeVisible()
  })

  test('should be readable at mobile, tablet and desktop widths', async ({ page }) => {
    await page.goto('/')

    for (const size of [
      { width: 375, height: 667 },
      { width: 768, height: 1024 },
      { width: 1920, height: 1080 },
    ]) {
      await page.setViewportSize(size)
      await expect(page.getByRole('heading', { level: 1, name: /Nikolay\s+Goranov/ })).toBeVisible()
      await expect(page.getByRole('heading', { name: 'Full-Stack Developer' })).toBeVisible()
    }
  })
})
