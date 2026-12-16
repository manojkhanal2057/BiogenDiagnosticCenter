from playwright.sync_api import sync_playwright
import os
base=os.environ.get('BASE_URL','http://127.0.0.1:4173')
routes=['/','/about','/team','/laboratory','/services','/services/hematology','/tests','/tests/hba1c','/packages','/packages/basic','/book','/home-collection','/gallery','/reports','/blog','/blog/hba1c','/news','/preparation','/faq','/contact','/privacy','/terms','/disclaimer','/not-found']
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox','--disable-dev-shm-usage','--single-process','--no-zygote'])
 page=browser.new_page(viewport={'width':1440,'height':900}, reduced_motion='reduce')
 page.route('https://maps.google.com/**',lambda route:route.fulfill(status=200,content_type='text/html',body='<html></html>'))
 errors=[]
 page.on('pageerror',lambda e:errors.append(str(e)))
 for route in routes:
  page.goto(base+route,wait_until='networkidle')
  assert page.locator('main h1').count()==1,route
  assert page.locator('main').inner_text().strip(),route
  assert page.evaluate('Array.from(document.images).filter(i=>i.complete&&!i.naturalWidth).length')==0,route
 print('PASS routes:',len(routes))
 for w in [360,390,768,1024,1440]:
  page.set_viewport_size({'width':w,'height':900})
  page.goto(base,wait_until='networkidle')
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),f'overflow at {w}'
  if w in [390,1440]:page.screenshot(path=f'/tmp/biogen-{w}.png',full_page=True)
  print('PASS viewport',w)
 page.locator('.hero-search input').fill('HbA1c')
 page.locator('.hero-search button').click()
 page.wait_for_url('**/tests?q=HbA1c')
 page.wait_for_function("document.querySelectorAll('.test-mini').length === 1")
 page.locator('.test-mini').click()
 page.wait_for_url('**/tests/hba1c')
 page.wait_for_function("document.querySelector('main h1')?.textContent === 'HbA1c'")
 assert page.locator('h1').inner_text()=='HbA1c'
 page.get_by_role('link',name='Enquire about this option').click()
 page.locator('[name=name]').fill('Test Person')
 page.locator('[name=phone]').fill('9800000000')
 page.locator('[name=date]').fill('2027-01-10')
 page.locator('[name=time]').fill('09:00')
 page.locator('[name=consent]').check()
 page.get_by_role('button',name='Review request').click()
 page.locator('[role=status]').wait_for()
 assert 'no request was sent' in page.locator('[role=status]').inner_text()
 print('PASS search, detail navigation, request form preview')
 page.get_by_role('button',name='नेपाली').click()
 page.wait_for_function("document.documentElement.lang === 'ne'")
 assert page.locator('html').get_attribute('lang')=='ne'
 page.set_viewport_size({'width':390,'height':900})
 page.get_by_role('button',name='Open menu').click()
 assert page.locator('.nav.open').is_visible()
 page.get_by_role('button',name='About Us submenu').click()
 assert page.locator('.dropdown.shown').is_visible()
 print('PASS language toggle and mobile menu')
 assert not errors,errors
 print('PASS no JavaScript page errors')
 browser.close()
