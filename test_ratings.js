const http = require('http');

const BASE_URL = 'http://localhost:3000';

// Test function to submit a rating via POST to /api/contacts
function testSubmitRating(name, email, message, rating) {
  return new Promise((resolve, reject) => {
    const postData = JSON.stringify({
      name,
      email,
      message,
      rating,
    });

    const options = {
      hostname: 'localhost',
      port: 3000,
      path: '/api/contacts',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(postData),
      },
    };

    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => {
        data += chunk;
      });
      res.on('end', () => {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          console.log('Rating submitted successfully:', JSON.parse(data));
          resolve(JSON.parse(data));
        } else {
          reject(new Error(`HTTP error! status: ${res.statusCode}, body: ${data}`));
        }
      });
    });

    req.on('error', (e) => {
      console.error('Error submitting rating:', e);
      reject(e);
    });

    req.write(postData);
    req.end();
  });
}

// Test function to fetch contacts and check if ratings are saved
function testFetchContacts() {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: 'localhost',
      port: 3000,
      path: '/api/contacts',
      method: 'GET',
    };

    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => {
        data += chunk;
      });
      res.on('end', () => {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          const contacts = JSON.parse(data);
          console.log('Fetched contacts:', contacts);
          resolve(contacts);
        } else {
          reject(new Error(`HTTP error! status: ${res.statusCode}, body: ${data}`));
        }
      });
    });

    req.on('error', (e) => {
      console.error('Error fetching contacts:', e);
      reject(e);
    });

    req.end();
  });
}

// Run tests
async function runTests() {
  console.log('=== Testing Rating Save to Backend ===');

  try {
    // Test 1: Submit a rating
    console.log('\nTest 1: Submit rating');
    await testSubmitRating('Test User', 'test@example.com', 'Test message', 5);

    // Test 2: Submit another rating
    console.log('\nTest 2: Submit another rating');
    await testSubmitRating('Another User', 'another@example.com', 'Another message', 3);

    // Test 3: Fetch contacts to verify ratings are saved
    console.log('\nTest 3: Fetch contacts to verify ratings');
    const contacts = await testFetchContacts();

    // Check if ratings are present
    const ratingsPresent = contacts.some(contact => contact.rating !== null);
    if (ratingsPresent) {
      console.log('✓ Ratings are being saved to the backend.');
    } else {
      console.log('✗ No ratings found in the backend.');
    }

    console.log('\n=== All tests completed ===');
  } catch (error) {
    console.error('Test failed:', error);
  }
}

runTests();
