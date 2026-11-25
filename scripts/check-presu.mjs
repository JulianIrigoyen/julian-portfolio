// Check the gated page and its five PNG downloads against the price sheet.
// node scripts/check-presu.mjs [base] [outDir]
import assert from "node:assert/strict"
import { mkdirSync, readFileSync } from "node:fs"
import { join } from "node:path"
import { chromium } from "playwright-core"
import { MARKET_LABEL, SERVICES, SOURCES, TERMS, range } from "../app/tarifario/data.ts"

const base = process.argv[2] ?? "http://localhost:3488"
const out = process.argv[3] ?? "/tmp/presu"
const pass = process.env.PRESU_PASSWORD ?? readFileSync(".env.local", "utf8").match(/^PRESU_PASSWORD=(.*)$/m)?.[1]
assert.ok(pass, "Set PRESU_PASSWORD before running this check.")
mkdirSync(out, { recursive: true })
const browser = await chromium.launch({ channel: "chrome" })

async function capture(page, name) {
  await page.evaluate(() => document.fonts.ready)
  await page.screenshot({ path: join(out, name + ".png"), style: "nextjs-portal { display: none !important; }" })
}

async function measure(page) {
  return page.evaluate(() => {
    const box = (selector) => document.querySelector(selector).getBoundingClientRect()
    const sourcesTop = box("footer details").top
    const gap = sourcesTop - Math.max(box("footer ul").bottom, box("footer section:last-child").bottom)
    const cells = [...document.querySelectorAll("table tbody td")]
    const clippedPrices = cells.filter((cell) => cell.scrollWidth > cell.clientWidth + 1).length
    const columnShift = Math.max(...cells.map((cell, index) =>
      Math.abs(cell.getBoundingClientRect().right - cells[index % 2].getBoundingClientRect().right)))
    const overflow = document.documentElement.scrollWidth - innerWidth
    return { gap, clippedPrices, columnShift, overflow }
  })
}

try {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" })
  await ctx.grantPermissions(["clipboard-read", "clipboard-write"], { origin: base })
  const errors = []
  const observe = (tab) => {
    tab.on("pageerror", (error) => errors.push(error.message))
    tab.on("console", (message) => { if (message.type() === "error") errors.push(message.text()) })
  }
  ctx.on("page", observe)
  const page = await ctx.newPage()
  await page.goto(base + "/tarifario", { waitUntil: "networkidle" })
  const gate = page.locator("#clave")
  await gate.waitFor()
  await capture(page, "1-gate")
  await gate.fill("nope")
  await gate.press("Enter")
  await page.getByText("Esa no es la clave.").waitFor()
  await capture(page, "2-wrong")
  await gate.fill(pass).catch(() => { throw new Error("Could not fill the password field.") })
  await gate.press("Enter")
  await page.getByRole("heading", { name: "Servicios y tarifas" }).waitFor()
  await capture(page, "3-open")

  const tables = page.getByRole("table")
  assert.equal(await tables.count(), SERVICES.length)
  for (const [index, service] of SERVICES.entries()) {
    assert.deepEqual(await tables.nth(index).locator("td").allTextContents(),
      service.tiers.flatMap((tier) => [range(tier.local), range(tier.exterior)]))
    const toggle = page.getByRole("button", { name: service.name, exact: true })
    await toggle.click()
    const detail = page.locator("#" + await toggle.getAttribute("aria-controls"))
    assert.ok(await detail.isVisible())
    for (const tier of service.tiers) {
      assert.ok(await detail.getByText(tier.includes, { exact: true }).isVisible())
    }
    await toggle.click()
    assert.ok(await detail.isHidden())
  }

  await page.getByRole("button", { name: "Compartir tarifario" }).click()
  for (const market of ["local", "exterior"]) {
    await page.getByRole("radio", { name: MARKET_LABEL[market] }).check()
    await page.getByRole("button", { name: "Copiar como texto" }).click()
    await page.getByText(`Tarifario de ${MARKET_LABEL[market]} copiado.`).waitFor()
    const copied = await page.evaluate(() => navigator.clipboard.readText())
    for (const service of SERVICES) for (const tier of service.tiers) {
      assert.ok(copied.includes(`${tier.name}: USD ${range(tier[market])}`))
    }
    for (const source of SOURCES) assert.ok(copied.includes(source.url))

    for (const format of market === "local" ? ["post", "story", "fuentes"] : ["post", "story"]) {
      const link = page.locator(`a[download][href*="f=${format}&m=${market}"]`)
      const file = format === "fuentes" ? "fuentes.png" : `${market}-${format}.png`
      const [download] = await Promise.all([page.waitForEvent("download"), link.click()])
      const path = join(out, "placa-" + file)
      await download.saveAs(path)
      const bytes = readFileSync(path)
      assert.deepEqual(bytes, readFileSync(new URL("../app/tarifario/placa/" + file, import.meta.url)))
      assert.equal(bytes.readUInt32BE(16), 1080)
      assert.equal(bytes.readUInt32BE(20), format === "story" ? 1920 : 1350)
      console.log("Matched download", file)
    }
  }
  await capture(page, "sharing")
  const agent = page.getByRole("button", { name: "Agente de IA" })
  await agent.click()
  await page.locator("#" + await agent.getAttribute("aria-controls")).scrollIntoViewIfNeeded()
  await capture(page, "5-exterior-open")

  for (const width of [1440, 1024, 768, 390]) {
    const tab = await ctx.newPage()
    await tab.setViewportSize({ width, height: width === 390 ? 844 : 900 })
    await tab.goto(base + "/tarifario", { waitUntil: "networkidle" })
    await tab.evaluate(() => document.fonts.ready)
    const layout = await measure(tab)
    assert.equal(layout.overflow, 0)
    assert.equal(layout.clippedPrices, 0)
    assert.ok(layout.columnShift < 1)
    assert.ok(layout.gap > 0)
    assert.deepEqual(await tab.locator("footer ul li").allTextContents(), TERMS)
    console.log(`${width}px`, layout)
    if (width === 390) await capture(tab, "4-phone")

    // Capture in one viewport so Chrome does not stitch old tiles after a resize.
    const height = await tab.evaluate(() => document.documentElement.scrollHeight)
    await tab.setViewportSize({ width, height })
    await capture(tab, "full-" + width)

    await tab.setViewportSize({ width, height: 900 })
    await tab.locator("footer summary").click()
    const refs = tab.locator("footer ol li a")
    assert.equal(await refs.count(), SOURCES.length)
    assert.ok(await refs.last().isVisible())
    assert.deepEqual(await refs.evaluateAll((links) => links.map((link) => link.getAttribute("href"))), SOURCES.map((source) => source.url))
    assert.equal((await measure(tab)).overflow, 0)
    if (width === 390) {
      await tab.getByRole("button", { name: "Compartir tarifario" }).click()
      await tab.getByRole("radio", { name: "Exterior" }).check()
      await tab.getByRole("button", { name: "App móvil", exact: true }).click()
      assert.equal((await measure(tab)).overflow, 0)
      await refs.last().scrollIntoViewIfNeeded()
      await capture(tab, "sources-phone")
    }
    await tab.close()
  }
  await page.getByRole("button", { name: "Cerrar sesión" }).click()
  await page.locator("#clave").waitFor()
  assert.equal((await ctx.request.get(base + "/tarifario/placa.png?f=post")).status(), 404)
  assert.deepEqual(errors, [])
  console.log("Passed gate, prices, scope, clipboard, downloads, sources and logout. Browser errors: 0.")
} finally {
  await browser.close()
}
