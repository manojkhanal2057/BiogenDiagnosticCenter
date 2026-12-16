from playwright.sync_api import sync_playwright, expect
import os
base=os.environ.get('BASE_URL','http://127.0.0.1:4173')
routes=['/','/about','/team','/laboratory','/services','/services/hematology','/tests','/tests/hba1c','/packages','/packages/basic','/book','/home-collection','/gallery','/reports','/blog','/blog/hba1c','/news','/preparation','/faq','/contact','/privacy','/terms','/disclaimer','/not-found']
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox','--disable-dev-shm-usage','--single-process','--no-zygote'])
 page=browser.new_page(viewport={'width':390,'height':844},reduced_motion='reduce')
 page.set_default_timeout(8000)
 page.route('https://maps.google.com/**',lambda route:route.fulfill(status=200,content_type='text/html',body='<html></html>'))
 errors=[]
 page.on('pageerror',lambda e:errors.append(str(e)))
 for route in routes:
  page.goto(base+route,wait_until='domcontentloaded')
  expect(page.locator('main h1')).to_be_visible()
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),route
 print('PASS mobile overflow checks across',len(routes),'routes')
 page.goto(base+'/',wait_until='networkidle')
 expect(page.locator('main h1')).to_contain_text('Better health')
 page.get_by_role('button',name='Next slide').click()
 expect(page.locator('main h1')).to_contain_text('preventive')
 page.get_by_role('button',name='Previous slide').click()
 expect(page.locator('main h1')).to_contain_text('Better health')
 assert page.locator('.intro-grid').evaluate('(e)=>getComputedStyle(e).gridTemplateColumns.split(" ").length')==1
 page.goto(base+'/packages',wait_until='networkidle')
 page.get_by_role('combobox',name='Filter category').select_option('Focused')
 expect(page.locator('.item-card')).to_have_count(5)
 page.get_by_role('button',name='List view').click()
 expect(page.locator('.card-list')).to_be_visible()
 page.goto(base+'/book',wait_until='networkidle')
 page.locator('[name=collection]').select_option('home')
 expect(page.locator('[name=address]')).to_be_visible()
 page.locator('[name=collection]').select_option('visit')
 expect(page.locator('[name=address]')).to_have_count(0)
 page.locator('[name=test]').fill('HbA1c')
 expect(page.locator('datalist option').first).to_be_attached()
 page.screenshot(path='/tmp/biogen-v2-book-mobile.png',full_page=True)
 page.set_viewport_size({'width':1440,'height':900})
 page.screenshot(path='/tmp/biogen-v2-book-desktop.png',full_page=True)
 page.goto(base+'/gallery',wait_until='networkidle')
 page.get_by_role('button',name='View hero image').click()
 expect(page.get_by_role('dialog')).to_be_visible()
 page.get_by_role('button',name='Close image').click()
 expect(page.get_by_role('dialog')).to_have_count(0)
 page.goto(base+'/faq',wait_until='networkidle')
 page.locator('summary').first.click()
 assert page.locator('details').first.get_attribute('open') is not None
 assert not errors,errors
 print('PASS hero slides, package filters/list view, conditional booking fields, gallery dialog, FAQ and no page errors')
 browser.close()
