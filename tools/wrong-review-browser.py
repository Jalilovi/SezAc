from playwright.sync_api import sync_playwright
import subprocess, os, time, pathlib
server=subprocess.Popen(['node','server.mjs'],env={**os.environ,'PORT':'4187'},stdout=subprocess.PIPE,stderr=subprocess.PIPE)
base='http://127.0.0.1:4187/'
pathlib.Path("evidence").mkdir(exist_ok=True)
checks=[]
def check(val, msg):
    assert val, msg
    checks.append(msg)
try:
    time.sleep(.5)
    with sync_playwright() as p:
        browser=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),headless=True,args=['--no-sandbox','--disable-dev-shm-usage'])
        for width in [320,390,1366]:
            for lang in ['az','ka']:
                context=browser.new_context(viewport={'width':width,'height':850}, reduced_motion='reduce')
                page=context.new_page(); errors=[]; failures=[]
                page.on("pageerror",lambda x: errors.append(str(x)))
                page.on("response",lambda r: failures.append((r.status,r.url)) if r.status>=400 else None)
                page.goto(base+'#/quiz/linear-equations')
                page.locator('[data-language="'+lang+'"]').click()
                page.locator('form#quiz-form').wait_for()
                label=f'{width}/{lang}'
                for choice in [0,2,0]:
                    page.locator(f'input[name=answer][value="{choice}"]').check()
                    page.locator('#quiz-form button[type=submit]').click()
                score=page.locator('.score-value').inner_text()
                check('1' in score and '3' in score,label+' full score 1/3')
                check(page.locator('[data-action=wrong-review-start]').is_visible(),label+' review starts')
                if width in (390,1366): page.screenshot(path=f'evidence/{label.replace("/","-")}-result.png',full_page=True)
                page.locator('[data-action=wrong-review-start]').click()
                check(page.locator('#wrong-review-form button[type=submit]').is_disabled(),label+' unanswered check disabled')
                check(page.locator('.wrong-review-feedback').count()==0,label+' no early answer leak')
                check('1 / 2' in page.locator('.quiz-progress span').inner_text(),label+' only two missed questions')
                page.locator('input[name=review-answer][value="1"]').check()
                page.locator('#wrong-review-form button[type=submit]').click()
                check(page.locator('.wrong-review-feedback.right').is_visible(),label+' right feedback')
                check(page.locator('input[name=review-answer][value="0"]').is_disabled(),label+' checked options locked')
                check(page.locator('.review-choice-label').count()==1,label+' visible correct option')
                if width in (390,1366): page.screenshot(path=f'evidence/{label.replace("/","-")}-feedback.png',full_page=True)
                check(page.evaluate('document.documentElement.scrollWidth === window.innerWidth'),label+' feedback no horizontal overflow')
                page.locator('#wrong-review-form button[type=submit]').click()
                check('2 / 2' in page.locator('.quiz-progress span').inner_text(),label+' second missed question')
                page.locator('input[name=review-answer][value="0"]').check()
                page.locator('#wrong-review-form button[type=submit]').click()
                check(page.locator('.wrong-review-feedback.wrong').is_visible(),label+' wrong feedback')
                check(page.locator('.review-choice-label').count()==2,label+' wrong and correct options labeled')
                page.locator('#wrong-review-form button[type=submit]').click()
                check('1' in page.locator('.score-value').inner_text() and '2' in page.locator('.score-value').inner_text(),label+' supplemental score 1/2')
                check(page.locator('.wrong-review-evidence').is_visible(),label+' supplemental evidence notice')
                page.locator('[data-action=wrong-review-exit]').click()
                check(page.locator('.score-value').inner_text()==score,label+' initial score unchanged')
                page.goto(base+'#/path'); page.reload()
                check(page.locator('[data-progress-attempted]').inner_text()=='0/44',label+' reload clears guest state')
                # Full attempt and wrong-only review again, confirm same-page evidence
                page.goto(base+'#/quiz/linear-equations')
                for choice in [0,2,0]:
                    page.locator(f'input[name=answer][value="{choice}"]').check()
                    page.locator('#quiz-form button[type=submit]').click()
                page.locator('[data-action=wrong-review-start]').click()
                for choice in [1,2]:
                    page.locator(f'input[name=review-answer][value="{choice}"]').check()
                    page.locator('#wrong-review-form button[type=submit]').click()
                    page.locator('#wrong-review-form button[type=submit]').click()
                page.locator('[data-action=wrong-review-exit]').click()
                page.locator('a[href="#/path"]').last.click()
                check(page.locator('[data-progress-attempted]').inner_text()=='1/44',label+' one original direct attempt')
                check(page.locator('[data-progress-full]').inner_text()=='0',label+' practice did not overwrite score')
                check(page.locator('[data-progress-review]').inner_text()=='1',label+' original topic still needs review')
                check(page.evaluate('document.documentElement.scrollWidth === window.innerWidth'),label+' path no overflow')
                # Restart the full practice, get all answers right and confirm
                # the supplemental review invitation does not appear.
                page.goto(base+'#/quiz/linear-equations')
                page.locator('[data-action=quiz-retry]').click()
                for choice in [1,2,2]:
                    page.locator(f'input[name=answer][value="{choice}"]').check()
                    page.locator('#quiz-form button[type=submit]').click()
                check(page.locator('[data-action=wrong-review-start]').count()==0,label+' perfect full score has no review invitation')
                check(not errors,label+' page JS errors zero')
                check(not failures,label+' HTTP errors zero')
                context.close()
        browser.close()
finally:
    server.terminate()
    server.wait(timeout=3)
print(f'{len(checks)} browser assertions PASS')
print('\n'.join(checks))
