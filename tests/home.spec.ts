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

    await expect(page).toHaveTitle('Web Development & Website Redesign in Sofia | NRG')

    await expect(page.getByRole('heading', { level: 1, name: /Business websites\s+and web apps/ })).toBeVisible()
    await expect(page.getByText('Nikolay Goranov · Full-stack developer in Sofia', { exact: true })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Technical Skills' })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Featured Work' })).toBeVisible()

    await expect(page.getByRole('link', { name: 'View My Work' })).toBeVisible()
    await expect(page.getByRole('link', { name: 'Get In Touch' }).first()).toBeVisible()

    await openMobileNavIfNeeded(page)
    await expect(page.getByRole('link', { name: 'Projects', exact: true }).first()).toBeVisible()
    await expect(page.getByRole('link', { name: 'About', exact: true }).first()).toBeVisible()
    await expect(page.getByRole('link', { name: 'Contact', exact: true }).first()).toBeVisible()
  })

  test('should link to the Matcha Shop Sofia project details', async ({ page }) => {
    await page.goto('/projects')
    const project = page.getByRole('link', { name: 'Open Matcha Shop Sofia project details' })
    await expect(project).toBeVisible()
    await expect(project.getByRole('link', { name: 'View Details' })).toHaveAttribute('href', '/projects/matcha-shop-sofia')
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
