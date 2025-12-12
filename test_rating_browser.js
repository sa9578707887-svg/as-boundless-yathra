const puppeteer = require('puppeteer');

async function testRatingWidget() {
  console.log('=== Testing Rating Widget with Puppeteer ===');

  let browser;
  try {
    browser = await puppeteer.launch({ headless: true });
    const page = await browser.newPage();

    // Load the HTML file
    await page.goto(`file://${__dirname}/AS BOUNDLESS YATHRA.html`);

    // Wait for the map to load
    await page.waitForSelector('#map');

    // Simulate clicks to navigate to the website section
    // Click 1: Earth to India
    await page.click('body');
    await page.waitForTimeout(1000);

    // Click 2: India to Tamil Nadu
    await page.click('body');
    await page.waitForTimeout(1000);

    // Click 3: Tamil Nadu to Website
    await page.click('body');
    await page.waitForTimeout(1000);

    // Wait for website to be visible
    await page.waitForSelector('#website', { visible: true });

    // Test 1: Check if rating widget is visible
    const ratingBoxVisible = await page.$('#website .rating-box') !== null;
    console.log('Test 1: Rating widget visible:', ratingBoxVisible ? 'PASS' : 'FAIL');

    // Test 2: Click on 4 stars
    await page.click('#website .rating span[data-rating="4"]');
    await page.waitForTimeout(500);

    // Check if message shows "You rated 4 stars!"
    const messageAfterSelect = await page.$eval('#website #ratingMessage', el => el.textContent);
    const test2Pass = messageAfterSelect === 'You rated 4 stars!';
    console.log('Test 2: Rating selection message:', test2Pass ? 'PASS' : `FAIL (got: "${messageAfterSelect}")`);

    // Test 3: Click submit and check if modal appears
    await page.click('#website #submitRating');
    await page.waitForTimeout(500);

    const modalVisible = await page.$eval('#ratingThankModal', el => window.getComputedStyle(el).display === 'block');
    const test3Pass = modalVisible;
    console.log('Test 3: Modal appears after submit:', test3Pass ? 'PASS' : 'FAIL');

    // Test 3b: Check if modal disappears after 4 seconds
    await page.waitForTimeout(4000);
    const modalHidden = await page.$eval('#ratingThankModal', el => window.getComputedStyle(el).display === 'none');
    const test3bPass = modalHidden;
    console.log('Test 3b: Modal disappears after 4 seconds:', test3bPass ? 'PASS' : 'FAIL');

    // Test 4: Check if submit button is disabled
    const submitDisabled = await page.$eval('#website #submitRating', el => el.disabled);
    console.log('Test 4: Submit button disabled:', submitDisabled ? 'PASS' : 'FAIL');

    // Test 5: Check if stars are disabled (pointer-events: none)
    const starsDisabled = await page.$$eval('#website .rating span', spans =>
      spans.every(span => window.getComputedStyle(span).pointerEvents === 'none')
    );
    console.log('Test 5: Stars disabled:', starsDisabled ? 'PASS' : 'FAIL');

    // Test 6: Try submitting without selecting rating (should show alert)
    // First, reload page to reset
    await page.reload();
    await page.waitForSelector('#map');
    await page.click('body');
    await page.waitForTimeout(1000);
    await page.click('body');
    await page.waitForTimeout(1000);
    await page.click('body');
    await page.waitForTimeout(1000);
    await page.waitForSelector('#website', { visible: true });

    // Listen for alert
    let alertMessage = '';
    page.on('dialog', async dialog => {
      alertMessage = dialog.message();
      await dialog.dismiss();
    });

    // Click submit without selecting rating
    await page.click('#website #submitRating');
    await page.waitForTimeout(500);

    const test6Pass = alertMessage === 'Please select a rating first.';
    console.log('Test 6: Alert for no rating:', test6Pass ? 'PASS' : `FAIL (got: "${alertMessage}")`);

    // Overall result
    const allTests = [ratingBoxVisible, test2Pass, test3Pass, test3bPass, submitDisabled, starsDisabled, test6Pass];
    const passedTests = allTests.filter(Boolean).length;
    console.log(`\nOverall: ${passedTests}/${allTests.length} tests passed`);

    return passedTests === allTests.length;

  } catch (error) {
    console.error('Test failed with error:', error);
    return false;
  } finally {
    if (browser) {
      await browser.close();
    }
  }
}

testRatingWidget().then(success => {
  console.log(success ? '\n✓ All rating widget tests passed!' : '\n✗ Some rating widget tests failed!');
  process.exit(success ? 0 : 1);
});
