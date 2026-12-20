// Checks specific to the Tend site, most of them rules from CLAUDE.md.
import { test, describe, before, after } from 'node:test'
import assert from 'node:assert/strict'
import { chromium } from 'playwright'
import { site, loadPage, textOf, serveDist } from './lib.mjs'
import { site as siteInfo } from '../src/siteInfo.js'

const pages = site.pages.map((p) => ({ ...p, ...loadPage(p.path) }))

describe('page: Tend', () => {
  test('P01 no root-relative paths, which break under the github.io sub-path', () => {
    for (const { path, html } of pages) assert.doesNotMatch(html, /\s(?:href|src|srcset)="\/(?!\/)/, path)
  })

  test('P02 the Play button has the listing and the price from siteInfo.js', () => {
    const play = [...loadPage('/').document.querySelectorAll('a[href*="play.google.com"]')]
    assert.ok(play.length > 0, 'no Play button')
    for (const a of play) {
      assert.equal(a.getAttribute('href'), siteInfo.playUrl)
      assert.ok(textOf(a).includes(siteInfo.price), `the button does not show ${siteInfo.price}`)
    }
  })
})

describe('page: Tend in the browser', () => {
  let server
  let browser
  before(async () => {
    server = await serveDist()
    browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {})
  })
  after(async () => {
    await browser?.close()
    await server?.close()
  })

  /** A fresh visitor. `outside` collects every request to another origin; all are blocked. */
  async function visit(urlPath, options = {}) {
    const context = await browser.newContext(options)
    const page = await context.newPage()
    const outside = []
    await page.route('**/*', (route) => {
      if (route.request().url().startsWith(server.origin)) return route.continue()
      outside.push(route.request().url())
      return route.abort()
    })
    await page.goto(server.origin + urlPath, { waitUntil: 'networkidle' })
    return { page, context, outside }
  }

  test('P03 nothing is loaded from another origin', async () => {
    for (const { path } of pages) {
      const { context, outside } = await visit(path)
      await context.close()
      assert.deepEqual(outside, [], path)
    }
  })

  test('P04 every page survives hydration under the github.io sub-path', async () => {
    for (const { path } of pages) {
      const context = await browser.newContext()
      const page = await context.newPage()
      const bad = []
      await page.route('**/*', async (route) => {
        const url = new URL(route.request().url())
        if (url.origin !== server.origin) return route.abort()
        if (!url.pathname.startsWith(site.subPath)) { bad.push(url.pathname); return route.abort() }
        const response = await route.fetch({ url: server.origin + url.pathname.slice(site.subPath.length - 1) })
        if (!response.ok()) bad.push(url.pathname)
        return route.fulfill({ response })
      })
      await page.goto(server.origin + site.subPath + path.slice(1), { waitUntil: 'networkidle' })
      const h1 = await page.locator('h1').allTextContents()
      await context.close()
      assert.deepEqual(bad, [], `${path}: requests outside the sub-path, or missing`)
      assert.deepEqual(h1, [textOf(loadPage(path).document.querySelector('h1'))], `${path} was replaced on hydration`)
    }
  })

  test('P05 the theme follows the system and saves nothing until the visitor flips it', async () => {
    for (const colorScheme of ['light', 'dark']) {
      const { page, context } = await visit('/', { colorScheme })
      const theme = () => page.evaluate(() => [document.documentElement.dataset.theme ?? null, localStorage.getItem('theme')])
      const flipped = colorScheme === 'light' ? 'dark' : 'light'
      assert.deepEqual(await theme(), [null, null])
      await page.locator('button.theme').first().click()
      assert.deepEqual(await theme(), [flipped, flipped])
      await page.goto(`${server.origin}/privacy/`)
      assert.deepEqual(await theme(), [flipped, flipped], 'the choice is lost on the next page')
      await context.close()
    }
  })
  test('P06 checking off today adds one day, and a goal redraws the year', async () => {
    const { page, context } = await visit('/')
    const days = async () => parseInt(await page.locator('.status').textContent(), 10)
    const dots = () => page.locator('.year i.on').count()
    assert.equal(await page.locator('.year i').count(), 365)
    const before = await days()
    assert.equal(before, await dots())
    await page.getByRole('button', { name: 'Stretch today' }).click()
    assert.equal(await days(), before + 1)
    assert.equal(await dots(), before + 1)
    await page.getByRole('button', { name: '3 times a week' }).click()
    assert.ok(await days() < before)
    assert.equal(await days(), await dots())
    assert.equal(await page.locator('.goals [aria-pressed="true"]').textContent(), '3 times a week')
    await context.close()
  })
})
