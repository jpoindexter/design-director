const assert = require('node:assert/strict')
const path = require('node:path')
const { pathToFileURL } = require('node:url')
const { chromium } = require(require.resolve('playwright', { paths: [process.cwd(), __dirname] }))
const url = pathToFileURL(path.resolve(__dirname, '../examples/approval/index.html')).href
async function review(browser, width) {
  const page = await browser.newPage({ viewport: {width, height:844} })
  const errors = []
  page.on('pageerror', e => errors.push(e.message))
  page.on('request', r => { if (!r.url().startsWith('file:')) errors.push(r.url()) })
  page.setDefaultTimeout(2500)
  const field = selector => page.locator(selector)
  const activate = async selector => {
    if (width < 400) await field(selector).click()
    else await field(selector).press('Enter')
  }
  const checkWidth = async () => {
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)
    assert.equal(overflow,0,'Width '+ width + ' with '+ await field('nav [aria-current]').innerText())
  }
  const records = async () => field('#records dd').allTextContents()
  const live = 'Machine wash cold · €128'
  const safe = 'Hand wash cold · €128'
  await page.goto(url + '?early')
  assert.equal(await field('.conflict').count(),0)
  assert.doesNotMatch(await field('#outcome').innerText(),/€20/)
  assert(await field('#save').isDisabled())
  await page.goto(url)
  await checkWidth()
  assert.match(await field('.conflict').innerText(),/148/)
  assert.match(await field('#outcome').innerText(),/€20/)
  assert(await field('#save').isDisabled())
  await field('summary').click()
  assert.deepEqual(await records(),[live,'No draft saved'])
  for (const view of ['log','edit','compare']) {
    await activate('nav a[href="?view='+view+'"]')
    await checkWidth()
    assert.equal(await field('body').getAttribute('data-view'),view)
    assert(await field('#save').isDisabled())
    assert.match(await field('#proposal').innerText(),/148/)
    await activate('#resolve')
    assert(await field('#save').isEnabled())
    assert(await field('#save').evaluate(node => document.activeElement === node))
    if (view === 'log') {
      assert.match(await field('#proposal').innerText(),/€128 → €148/)
      assert.match(await field('#proposal').innerText(),/Your decision/)
    } else {
      assert.doesNotMatch(await field('#proposal').innerText(),/148/)
      assert.match(await field('#proposal').innerText(),/Kept by you/)
    }
    await activate('#resolve')
    assert(await field('#save').isDisabled())
    await activate('#resolve')
    await activate('#save')
    assert.deepEqual(await records(),[live,safe])
    assert.equal(await field('#save').count(),0)
    await checkWidth()
    await activate('#undo')
    assert.deepEqual(await records(),[live,'No draft saved'])
    await activate('#resolve')
  }
  await activate('#resolve')
  await field('summary').click()
  await activate('#save')
  await activate('summary')
  await page.waitForFunction(() => {
    const trigger = document.querySelector('summary').getBoundingClientRect()
    const records = document.querySelector('#records').getBoundingClientRect()
    return records.height > 0 && trigger.top >= 0 && records.bottom <= innerHeight
  }, null, {timeout: 1000}).catch(() => assert.fail('Expanded records outside the viewport at ' + width))
  assert.deepEqual(await records(),[live,safe])
  await activate('nav a[href="?view=log"]')
  assert.deepEqual(await records(),[live,safe])
  await activate('#restart')
  assert.deepEqual(await records(),[live,'No draft saved'])
  assert(await field('#save').isDisabled())
  await page.addStyleTag({content:'html {font-size: 125% !important}'})
  for (const view of ['log','edit','compare']) {
    await activate('nav a[href="?view='+view+'"]')
    await checkWidth()
  }
  assert.deepEqual(errors,[])
  console.log('PASS',width,'three views, blocked save, reversal, history, local draft, stable live data, larger text, offline')
  await page.close()
}
;(async () => {
  const browser = await chromium.launch()
  try { for (const width of [1120,820,768,390,320]) await review(browser,width) }
  finally {await browser.close()}
})().catch(err => {console.error(err); process.exitCode = 1})
