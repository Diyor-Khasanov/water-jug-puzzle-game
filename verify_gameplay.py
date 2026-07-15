from playwright.sync_api import sync_playwright

def run_cuj(page):
    page.goto("http://localhost:3000")
    page.wait_for_timeout(2000)

    # Click the SHOW STEPS button in RightSidebar
    page.get_by_role("button", name="SHOW STEPS").click()
    page.wait_for_timeout(1000)

    # Interaction with the first glass jug
    # Click 10L (first jug, id=1, containing 10L initially)
    # The text is "10L MAX 10L" or similar
    page.get_by_role("button", name="10 Liter Jug").click()
    page.wait_for_timeout(1000)

    # Click the second jug (7L) to pour water from 10L into 7L
    page.get_by_role("button", name="7 Liter Jug").click()
    page.wait_for_timeout(1500)

    # Click 7L jug to select it
    page.get_by_role("button", name="7 Liter Jug").click()
    page.wait_for_timeout(1000)

    # Click 4L jug to pour water from 7L to 4L
    page.get_by_role("button", name="4 Liter Jug").click()
    page.wait_for_timeout(1500)

    # Take screenshot at final state
    page.screenshot(path="/home/jules/verification/screenshots/verification.png")
    page.wait_for_timeout(1000)

if __name__ == "__main__":
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        context = browser.new_context(
            record_video_dir="/home/jules/verification/videos"
        )
        page = context.new_page()
        try:
            run_cuj(page)
        finally:
            context.close()
            browser.close()
