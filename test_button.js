const puppeteer = require('puppeteer');

async function testButton() {
  console.log('=== Testing "Visit Official TN Tourism Site" Button ===');

  let browser;
  try {
    browser = await puppeteer.launch({ headless: false }); // Headless false to see the browser
    const page = await browser.newPage();

    // Load the HTML file
    const filePath = 'file://' + __dirname + '/AS BOUNDLESS YATHRA.html';
    await page.goto(filePath);

    // Wait for the website section to load (after map interaction)
    await page.waitForSelector('#website', { visible: true });

    // Check if the button exists
    const buttonExists = await page.$('.visit-btn');
    if (!buttonExists) {
      console.log('✗ Button not found');
      return;
    }
    console.log('✓ Button exists');

    // Check button text
    const buttonText = await page.$eval('.visit-btn', el => el.textContent.trim());
    if (buttonText === 'Visit Official TN Tourism Site') {
      console.log('✓ Button text is correct');
    } else {
      console.log('✗ Button text is incorrect:', buttonText);
    }

    // Check button styles
    const buttonStyles = await page.$eval('.visit-btn', el => {
      const computedStyle = window.getComputedStyle(el);
      return {
        backgroundColor: computedStyle.backgroundColor,
        color: computedStyle.color,
        display: computedStyle.display,
        marginTop: computedStyle.marginTop
      };
    });

    if (buttonStyles.backgroundColor === 'rgb(0, 175, 255)') {
      console.log('✓ Button background is blue (#00AFFF)');
    } else {
      console.log('✗ Button background is not blue:', buttonStyles.backgroundColor);
    }

    if (buttonStyles.color === 'rgb(255, 255, 255)') {
      console.log('✓ Button text is white');
    } else {
      console.log('✗ Button text is not white:', buttonStyles.color);
    }

    if (buttonStyles.display === 'inline-block') {
      console.log('✓ Button display is inline-block');
    } else {
      console.log('✗ Button display is not inline-block:', buttonStyles.display);
    }

    if (buttonStyles.marginTop === '10px') {
      console.log('✓ Button has margin-top of 10px');
    } else {
      console.log('✗ Button margin-top is not 10px:', buttonStyles.marginTop);
    }

    // Check positioning: should be below the "Start exploring" button
    const startExploringButton = await page.$('.cta .btn');
    const visitButton = await page.$('.visit-btn');

    if (startExploringButton && visitButton) {
      const startRect = await startExploringButton.boundingBox();
      const visitRect = await visitButton.boundingBox();

      if (visitRect.y > startRect.y + startRect.height) {
        console.log('✓ Button is positioned below "Start exploring" button');
      } else {
        console.log('✗ Button is not positioned below "Start exploring" button');
      }
    }

    // Check link functionality
    const linkHref = await page.$eval('.visit-btn', el => el.href);
    if (linkHref === 'https://www.tamilnadutourism.tn.gov.in/') {
      console.log('✓ Button link is correct');
    } else {
      console.log('✗ Button link is incorrect:', linkHref);
    }

    // Check if link opens in new tab (target="_blank")
    const target = await page.$eval('.visit-btn', el => el.target);
    if (target === '_blank') {
      console.log('✓ Button opens in new tab');
    } else {
      console.log('✗ Button does not open in new tab:', target);
    }

    // Test hover effect (simulate hover and check transform)
    await page.hover('.visit-btn');
    await page.waitForTimeout(100); // Wait for transition
    const hoverTransform = await page.$eval('.visit-btn', el => window.getComputedStyle(el).transform);
    if (hoverTransform.includes('translateY(-1px)') && hoverTransform.includes('scale(1.03)')) {
      console.log('✓ Hover effect is working (translateY and scale)');
    } else {
      console.log('✗ Hover effect is not working:', hoverTransform);
    }

    console.log('=== Testing completed ===');

  } catch (error) {
    console.log('✗ Test failed with error:', error.message);
  } finally {
    if (browser) {
      await browser.close();
    }
  }
}

testButton();
