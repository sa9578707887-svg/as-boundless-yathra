const fs = require('fs');
const path = require('path');

// Read the HTML file
const htmlContent = fs.readFileSync('AS BOUNDLESS YATHRA.html', 'utf8');

// Test 1: Check if rating widget exists in footer
function testRatingWidgetExists() {
  const hasRatingBox = htmlContent.includes('class="rating-box"');
  const hasRatingDiv = htmlContent.includes('<div class="rating">');
  const hasSubmitButton = htmlContent.includes('id="submitRating"');
  const hasRatingMessage = htmlContent.includes('id="ratingMessage"');

  console.log('Test 1: Rating widget elements exist');
  console.log('✓ Rating box:', hasRatingBox);
  console.log('✓ Rating div:', hasRatingDiv);
  console.log('✓ Submit button:', hasSubmitButton);
  console.log('✓ Rating message div:', hasRatingMessage);

  return hasRatingBox && hasRatingDiv && hasSubmitButton && hasRatingMessage;
}

// Test 2: Check if JavaScript for rating functionality exists
function testRatingJavaScript() {
  const hasRatingSpansWeb = htmlContent.includes('ratingSpansWeb.forEach(span => {');
  const hasSelectedRatingWeb = htmlContent.includes('selectedRatingWeb = parseInt(span.getAttribute(\'data-rating\'))');
  const hasSubmitEventListener = htmlContent.includes('document.getElementById(\'submitRating\').addEventListener(\'click\'');
  const hasThanksMessage = htmlContent.includes('\'Thanks for rating!\'');
  const hasAlertForNoRating = htmlContent.includes('alert(\'Please select a rating first.\')');

  console.log('\nTest 2: Rating JavaScript functionality');
  console.log('✓ Rating spans event listener:', hasRatingSpansWeb);
  console.log('✓ Selected rating logic:', hasSelectedRatingWeb);
  console.log('✓ Submit event listener:', hasSubmitEventListener);
  console.log('✓ Thanks message:', hasThanksMessage);
  console.log('✓ Alert for no rating:', hasAlertForNoRating);

  return hasRatingSpansWeb && hasSelectedRatingWeb && hasSubmitEventListener && hasThanksMessage && hasAlertForNoRating;
}

// Test 3: Check star elements
function testStarElements() {
  const starCount = (htmlContent.match(/<span data-rating="\d+">★<\/span>/g) || []).length;
  console.log('\nTest 3: Star elements');
  console.log('✓ Number of stars:', starCount === 5 ? '5 stars found' : `${starCount} stars found`);

  return starCount === 5;
}

// Test 4: Check disable logic
function testDisableLogic() {
  const hasDisableButton = htmlContent.includes('document.getElementById(\'submitRating\').disabled = true');
  const hasDisableStars = htmlContent.includes('ratingSpansWeb.forEach(span => span.style.pointerEvents = \'none\')');

  console.log('\nTest 4: Disable after submit');
  console.log('✓ Disable submit button:', hasDisableButton);
  console.log('✓ Disable stars:', hasDisableStars);

  return hasDisableButton && hasDisableStars;
}

// Run all tests
function runTests() {
  console.log('=== Testing Rating Widget Frontend ===\n');

  const test1 = testRatingWidgetExists();
  const test2 = testRatingJavaScript();
  const test3 = testStarElements();
  const test4 = testDisableLogic();

  console.log('\n=== Test Results ===');
  console.log('Test 1 (Elements exist):', test1 ? 'PASS' : 'FAIL');
  console.log('Test 2 (JavaScript logic):', test2 ? 'PASS' : 'FAIL');
  console.log('Test 3 (Star elements):', test3 ? 'PASS' : 'FAIL');
  console.log('Test 4 (Disable logic):', test4 ? 'PASS' : 'FAIL');

  const allPass = test1 && test2 && test3 && test4;
  console.log('\nOverall:', allPass ? 'ALL TESTS PASSED' : 'SOME TESTS FAILED');

  return allPass;
}

runTests();
