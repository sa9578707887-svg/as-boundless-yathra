// Simulate localStorage for testing
global.localStorage = {
  data: {},
  getItem(key) {
    return this.data[key] || null;
  },
  setItem(key, value) {
    this.data[key] = value;
  },
  removeItem(key) {
    delete this.data[key];
  },
  clear() {
    this.data = {};
  }
};

// Simulate DOM elements
global.document = {
  getElementById(id) {
    return {
      value: '',
      trim() { return this.value.trim(); },
      checked: false,
      style: {},
      innerHTML: '',
      appendChild() {},
      scrollIntoView() {},
      addEventListener() {}
    };
  },
  querySelector() {
    return { value: 'CASH' };
  },
  createElement() {
    return { style: {}, innerHTML: '' };
  }
};

// Simulate alert
global.alert = (msg) => console.log('ALERT:', msg);

// Simulate Date
const NativeDate = global.Date;
global.Date = class {
  constructor(dateStr) {
    if (dateStr) {
      this.date = new NativeDate(dateStr);
    } else {
      this.date = new NativeDate();
    }
  }
  toLocaleDateString() {
    return this.date.toLocaleDateString();
  }
  static now() {
    return new NativeDate().getTime();
  }
};

// Extract and simulate the booking submit logic
function simulateSubmitBooking(name, phone, persons, start, end, transport, payment, details, district, place) {
  if (!name || !phone || !persons || !start || !end || !transport || !payment) {
    alert('Please fill all required details before submitting.');
    return false;
  }

  const booking = {
    id: Date.now().toString(),
    name,
    phone,
    persons: parseInt(persons),
    startDate: new Date(start),
    endDate: new Date(end),
    transport,
    payment,
    details,
    district,
    place,
    createdAt: new Date()
  };

  let bookings = JSON.parse(localStorage.getItem(phone) || '[]');

  if (bookings.some(b => b.id === booking.id)) {
    alert('This booking already exists.');
    return false;
  }

  bookings.push(booking);
  localStorage.setItem(phone, JSON.stringify(bookings));
  console.log('Booking submitted successfully for phone:', phone);
  return true;
}

// Extract and simulate the fetchBookings logic
function simulateFetchBookings(phone) {
  if (!phone) {
    alert('Please enter your phone number.');
    return;
  }
  const bookings = JSON.parse(localStorage.getItem(phone) || '[]');
  console.log('Fetched bookings for phone', phone + ':', bookings.length, 'bookings');
  if (bookings.length === 0) {
    console.log('No bookings found for this phone number.');
  } else {
    bookings.forEach(booking => {
      console.log(`${booking.district} - ${booking.place} | Name: ${booking.name} | Persons: ${booking.persons} | Dates: ${new Date(booking.startDate).toLocaleDateString()} to ${new Date(booking.endDate).toLocaleDateString()} | Transport: ${booking.transport} | Payment: ${booking.payment} | Details: ${booking.details || 'None'}`);
    });
  }
}

// Run tests
console.log('=== Testing Booking System ===');

// Test 1: Submit a booking
console.log('\nTest 1: Submit booking');
const success = simulateSubmitBooking('Test User', '1234567890', '2', '2023-10-01', '2023-10-05', 'Bus', 'CASH', 'Test details', 'MADURAI', 'Meenakshi Amman Temple');
console.log('Submit result:', success);

// Test 2: Fetch the booking
console.log('\nTest 2: Fetch booking');
simulateFetchBookings('1234567890');

// Test 3: Submit another booking for same phone
console.log('\nTest 3: Submit second booking');
simulateSubmitBooking('Test User 2', '1234567890', '1', '2023-11-01', '2023-11-03', 'Car', 'CREDIT', 'Another test', 'CHENNAI', 'Marina Beach');

// Test 4: Fetch again (should show both)
console.log('\nTest 4: Fetch both bookings');
simulateFetchBookings('1234567890');

// Test 5: Fetch with no bookings
console.log('\nTest 5: Fetch with no bookings');
simulateFetchBookings('0987654321');

// Test 6: Fetch with empty phone
console.log('\nTest 6: Fetch with empty phone');
simulateFetchBookings('');

// Test 7: Check localStorage data
console.log('\nTest 7: localStorage contents');
console.log('localStorage data:', JSON.stringify(localStorage.data, null, 2));

console.log('\n=== All tests completed ===');
