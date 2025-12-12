const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// File-based storage
const bookingsFile = path.join(__dirname, 'bookings.json');
const contactsFile = path.join(__dirname, 'contacts.json');
const ratingsFile = path.join(__dirname, 'ratings.json');

// Ensure files exist
if (!fs.existsSync(bookingsFile)) {
  fs.writeFileSync(bookingsFile, JSON.stringify([]));
}
if (!fs.existsSync(contactsFile)) {
  fs.writeFileSync(contactsFile, JSON.stringify([]));
}
if (!fs.existsSync(ratingsFile)) {
  fs.writeFileSync(ratingsFile, JSON.stringify([]));
}

// Helper functions for file-based storage
function readBookings() {
  try {
    const data = fs.readFileSync(bookingsFile, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
}

function writeBookings(bookings) {
  fs.writeFileSync(bookingsFile, JSON.stringify(bookings, null, 2));
}

function readContacts() {
  try {
    const data = fs.readFileSync(contactsFile, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
}

function writeContacts(contacts) {
  fs.writeFileSync(contactsFile, JSON.stringify(contacts, null, 2));
}

function readRatings() {
  try {
    const data = fs.readFileSync(ratingsFile, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
}

function writeRatings(ratings) {
  fs.writeFileSync(ratingsFile, JSON.stringify(ratings, null, 2));
}

// Routes

// Get all districts and places (for frontend)
app.get('/api/districts', (req, res) => {
  const districts = {
    MADURAI: ['Meenakshi Amman Temple', 'Thirumalai Nayakar Palace', 'Alagar Koyil', 'Gandhi Museum', 'Vaigai Dam'],
    KANYAKUMARI: ['Vivekananda Rock', 'Thiruvalluvar Statue', 'Kanyakumari Beach', 'Sunrise Point', 'Kanyakumari Lighthouse'],
    OOTY: ['Doddabetta Peak', 'Ooty Lake', 'Botanical Gardens', 'Nilgiri Mountain Railway', 'Tea Gardens'],
    KODAIKANAL: ["Coaker's Walk", 'Bryant Park', 'Pillar Rocks', 'Kodaikanal Lake', 'Silver Cascade Falls'],
    CHENNAI: ['Marina Beach', 'Fort St. George', 'Kapaleeshwarar Temple', 'Government Museum', 'Mahabalipuram'],
    THANJAVUR: ['Brihadeeswarar Temple', 'Thanjavur Palace', 'Art Gallery', 'Saraswathi Mahal Library', 'Gangaikonda Cholapuram'],
    RAMANATHAPURAM: ['Ramanathaswamy Temple', 'Dhanushkodi', 'Pamban Bridge', 'Rameswaram Beach', 'Kothandaramaswamy Temple'],
    KALLAKURICHI: ['Chellakere Fort', 'Agasthiar Falls', 'Kallakurichi Temple', 'River Viewpoint', 'Local Heritage Museum']
  };
  res.json(districts);
});

// Booking submission
app.post('/api/bookings', (req, res) => {
  try {
    const { name, phone, persons, start, end, transport, pay, details, district, place } = req.body;

    // Validation
    if (!name || !phone || !persons || !start || !end || !transport || !pay) {
      return res.status(400).json({ error: 'All required fields must be filled' });
    }

    const bookings = readBookings();
    const booking = {
      id: Date.now().toString(),
      name,
      phone,
      persons: parseInt(persons),
      startDate: new Date(start),
      endDate: new Date(end),
      transport,
      payment: pay,
      details,
      district,
      place,
      createdAt: new Date()
    };

    bookings.push(booking);
    writeBookings(bookings);
    res.status(201).json({ message: 'Booking submitted successfully', bookingId: booking.id });
  } catch (error) {
    console.error('Booking error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Contact form submission
app.post('/api/contacts', (req, res) => {
  try {
    const { name, email, message, rating } = req.body;

    // Basic validation
    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Name, email, and message are required' });
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ error: 'Invalid email format' });
    }

    const contacts = readContacts();
    const contact = {
      id: Date.now().toString(),
      name,
      email,
      message,
      rating: rating ? parseInt(rating) : null,
      createdAt: new Date()
    };

    contacts.push(contact);
    writeContacts(contacts);
    res.status(201).json({ message: 'Contact form submitted successfully' });
  } catch (error) {
    console.error('Contact error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get bookings (filter by phone if provided)
app.get('/api/bookings', (req, res) => {
  try {
    const bookings = readBookings();
    const phone = req.query.phone;
    if (phone) {
      const filteredBookings = bookings.filter(b => b.phone === phone).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      res.json(filteredBookings.slice(0, 1)); // Return only the latest booking
    } else {
      // Return all bookings (for admin purposes)
      res.json(bookings);
    }
  } catch (error) {
    console.error('Get bookings error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get contacts (admin endpoint)
app.get('/api/contacts', (req, res) => {
  try {
    const contacts = readContacts();
    res.json(contacts);
  } catch (error) {
    console.error('Get contacts error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Backend is running' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
