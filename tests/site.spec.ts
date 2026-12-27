import { test, expect, type Page } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { copy, formatPrice, gallery, pictures, sections, slides, studio, treatments, type Lang } from '../src/content'

const errors = new WeakMap<Page, string[]>()
test.beforeEach(async ({ page }) => {
  const issues: string[] = []
  errors.set(page, issues)
  page.on('pageerror', error => issues.push(error.message))
  page.on('request', req => {
    if (!req.url().startsWith('http://127.0.0.1:4173/') || req.method() !== 'GET') issues.push(req.url())
  })
  page.on('response', res => { if (res.status() >= 400) issues.push(res.url()) })
  await page.goto('/')
  await expect(page.locator('h1')).toHaveText('A ritual in detail.')
  await page.evaluate(() => document.fonts.ready)
})
test.afterEach(({ page }) => { expect(errors.get(page)).toEqual([]) })

async function fit(page: Page) {
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true)
}

async function checkMetadata(page: Page, lang: Lang) {
  const title = [studio.name, copy[lang].nail, studio.city[lang]].join(' — ')
  await expect(page.locator('html')).toHaveAttribute('lang', lang === 'sr' ? 'sr-Latn' : 'en')
  await expect(page).toHaveTitle(title)
  await expect(page.locator('meta[name=robots]')).toHaveAttribute('content', 'noindex, nofollow')
  expect(studio.description[lang]).not.toEqual(copy[lang].noBooking)
  for (const selector of ['name="description"', 'property="og:description"', 'name="twitter:description"']) {
    await expect(page.locator('meta[' + selector + ']')).toHaveAttribute('content', studio.description[lang])
  }
  for (const selector of ['property="og:title"', 'name="twitter:title"']) {
    await expect(page.locator('meta[' + selector + ']')).toHaveAttribute('content', title)
  }
}

test('languages, persistence, local images, demo restrictions and FAQ', async ({ page }) => {
  // Check the English response that crawlers receive before React runs.
  const html = await (await page.request.get('/')).text()
  expect(html).toContain('<title>' + await page.title() + '</title>')
  expect(html).toContain('<meta name="description" content="' + studio.description.en + '"')
  for (const selector of ['property="og:image"', 'name="twitter:image"']) {
    await expect(page.locator('meta[' + selector + ']')).toHaveAttribute('content', 'https://studio-solene1.vercel.app/images/signature-look.webp')
  }
  expect(await (await page.request.get('/robots.txt')).text()).toContain('Disallow: /')
  await expect(page.locator('form, input, textarea, iframe')).toHaveCount(0)
  const links = await page.locator('a').evaluateAll(list => list.map(a => a.getAttribute('href')!))
  expect(links.filter(h => !h.startsWith('#'))).toEqual(['https://www.google.com/maps/search/?api=1&query=Trg+Republike%2C+Beograd%2C+Serbia'])
  for (const href of new Set(links.filter(h => h.startsWith('#')))) await expect(page.locator(href)).toHaveCount(1)
  await expect(page.locator('footer')).toContainText(copy.en.noBooking)
  for (const lang of ['en', 'sr'] as const) {
    if (lang === 'sr') {
      await page.locator('header button[lang=sr-Latn]').click()
      await checkMetadata(page, lang)
      await page.reload()
      await expect(page.locator('html')).toHaveAttribute('lang', 'sr-Latn')
      await expect(page.locator('h1')).toHaveText('Ritual u svakom detalju.')
    }
    await checkMetadata(page, lang)
    await fit(page)
    for (const [name, image] of Object.entries(pictures)) {
      const img = page.locator('img[src="/images/' + name + '.webp"]').first()
      await img.scrollIntoViewIfNeeded()
      await expect(img).toHaveAttribute('alt', image.alt[lang])
      await expect(img).toHaveAttribute('width', String(image.size[0]))
      await expect(img).toHaveAttribute('height', String(image.size[1]))
      await expect.poll(() => img.evaluate((el: HTMLImageElement) => [el.naturalWidth, el.naturalHeight])).toEqual(image.size)
    }
    for (const [question, answer] of copy[lang].faq) {
      await page.getByText(question, {exact:true}).click()
      await expect(page.getByText(answer)).toBeVisible()
    }
    await fit(page)
  }
  await page.locator('footer button[lang=en]').click()
  await checkMetadata(page, 'en')
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight))
  await expect(page.locator('footer')).toBeInViewport({ ratio: 0.99 })
})

test('sticky anchors, mobile menu, skip link and hero controls', async ({ page }) => {
  await page.keyboard.press('Tab')
  await expect(page.locator('.skip')).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page.locator('main')).toBeFocused()
  for (let i = 1; i <= slides.length; i++) {
    await page.locator('.hero .right').click()
    await expect(page.locator('.hero-visual > img')).toHaveAttribute('src', '/images/' + slides[i % slides.length] + '.webp')
  }
  await page.locator('.hero .left').click()
  await expect(page.locator('.hero-visual > img')).toHaveAttribute('src','/images/studio.webp')
  await page.locator('.hero a').click()
  await expect(page).toHaveURL(/#story$/)
  await page.locator('.interior a').click()
  await expect(page).toHaveURL(/#services$/)
  const mobile = page.viewportSize()!.width < 1024
  const toggle = page.locator('.toggle')
  if (mobile) {
    await toggle.click()
    await page.keyboard.press('Escape')
    await expect(toggle).toBeFocused()
    await toggle.click()
    await page.locator('.menu .button').click()
    await expect(page.locator('dialog')).toContainText(copy.en.demoText)
    await page.keyboard.press('Escape')
  }
  for (const section of sections) {
    if (mobile) await toggle.click()
    await page.locator((mobile ? 'dialog' : 'header') + ' nav a[href="#' + section + '"]').click()
    await expect(page.locator('dialog')).toHaveCount(0)
    await expect(page).toHaveURL(new RegExp('#' + section + '$'))
    await expect(page.locator('header')).toHaveClass('compact')
    const top = await page.locator('header').boundingBox()
    const title = await page.locator('#' + section + ' h2').boundingBox()
    expect(top!.y).toBe(0)
    expect(title!.y).toBeGreaterThanOrEqual(top!.height)
    expect(title!.y).toBeLessThan(page.viewportSize()!.height)
  }
  await page.locator('footer .round').click()
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0)
})

test('all reservations stay in the preview and retain the selected service', async ({ page }) => {
  const modal = page.getByRole('dialog')
  for (const lang of ['en', 'sr'] as const) {
    if (lang === 'sr') await page.locator('header button[lang=sr-Latn]').click()
    for (const button of await page.locator('header .button, .hero .button, .invitation .button, footer .button, .collection .line').all()) {
      await button.click()
      await expect(modal).toContainText(copy[lang].demoText)
      await expect(modal.locator('input, a, form, select')).toHaveCount(0)
      await modal.locator('.button').click()
      await expect(modal).toHaveCount(0)
    }
    await expect(page.locator('#services .caption').first()).toHaveText(copy[lang].sample)
    for (const [i, service] of treatments.entries()) {
      const row = page.locator('.service').nth(i)
      const price = formatPrice(service.price, lang)
      await expect(row.locator('.price')).toHaveText(price)
      await row.click()
      await expect(modal).toHaveAccessibleName(copy[lang].preview)
      await expect(modal).toContainText(service.name[lang])
      await expect(modal).toContainText(service.minutes + ' min')
      await expect(modal.locator('.price')).toHaveText(price)
      await expect(modal.locator('.close')).toBeFocused()
      await page.keyboard.press('Escape')
      await expect(row).toBeFocused()
    }
  }
})

test('all looks in both languages, keyboard, controls and demo handoff', async ({ page }) => {
  const dialog = page.getByRole('dialog')
  const entries = page.locator('#lookbook figure')
  const pad = (n: number) => String(n).padStart(2, '0')
  expect([...gallery].sort()).toEqual(['bronze-arc', 'espresso-gloss', 'pearl-flow', 'signature-look'])
  await expect(entries).toHaveCount(gallery.length)
  await expect(page.locator('html')).toHaveCSS('scroll-behavior', 'auto')
  for (const lang of ['en', 'sr'] as const) {
    if (lang === 'sr') await page.locator('header button[lang=sr-Latn]').click()
    await expect(page.locator('.collection-heading p')).toHaveText(copy[lang].galleryNote)
    for (const [i, name] of gallery.entries()) {
      const figure = entries.nth(i)
      const tile = figure.locator('button:not(.line)')
      const { title, alt } = pictures[name]
      const src = '/images/' + name + '.webp'
      await expect(figure.locator('figcaption')).toHaveText(pad(i + 1) + title[lang])
      await expect(tile).toHaveAccessibleName(copy[lang].open + ' — ' + title[lang])
      await expect(tile.locator('img')).toHaveAttribute('src', src)
      await expect(tile.locator('img')).toHaveAttribute('alt', alt[lang])
      await expect(tile.locator('img')).toHaveCSS('transition-duration', '0s')
      await tile.click()
      await expect(dialog).toHaveAccessibleName(copy[lang].galleryLabel)
      await expect(dialog).toHaveCSS('animation-name', 'none')
      await expect(dialog.locator('img')).toHaveAttribute('alt', alt[lang])
      await expect(dialog.locator('.gallery-controls span')).toHaveText(pad(i + 1) + ' / ' + pad(gallery.length))
      await expect(dialog.locator('h2')).toHaveText(title[lang])
      await page.keyboard.press('ArrowLeft')
      const prev = gallery[(i + gallery.length - 1) % gallery.length]
      await expect(dialog.locator('h2')).toHaveText(pictures[prev].title[lang])
      await page.keyboard.press('ArrowRight')
      await expect(dialog.locator('h2')).toHaveText(title[lang])
      await dialog.getByRole('button', { name: copy[lang].next }).click()
      const next = gallery[(i + 1) % gallery.length]
      await expect(dialog.locator('h2')).toHaveText(pictures[next].title[lang])
      await dialog.getByRole('button', { name: copy[lang].prev }).click()
      await expect(dialog.locator('img')).toHaveAttribute('src', src)
      await expect(dialog.locator('.button')).toBeInViewport({ ratio: 0.99 })
      await dialog.getByRole('button', { name: copy[lang].galleryBook }).click()
      await expect(dialog).toHaveAccessibleName(copy[lang].preview)
      await expect(dialog.locator('.choice')).toHaveText(title[lang])
      await expect(dialog.locator('img')).toHaveAttribute('src', src)
      await expect(dialog).toContainText(copy[lang].demoText)
      await dialog.locator('.close').click()
      await expect(tile).toBeFocused()
    }
    await entries.first().locator('button').first().click()
    await page.keyboard.press('Escape')
    await expect(dialog).toHaveCount(0)
    await fit(page)
  }
})

test('automated accessibility checks for page, lightbox and preview', async ({ page }) => {
  if (page.viewportSize()!.width === 390) await page.locator('header button[lang=sr-Latn]').click()
  async function scan() {
    const result = await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze()
    expect(result.violations.map(v => [v.id, v.nodes.map(n => [n.target,n.failureSummary])])).toEqual([])
  }
  await scan()
  await page.locator('figure button').first().click()
  await scan()
  await page.locator('.gallery .button').click()
  await scan()
})
