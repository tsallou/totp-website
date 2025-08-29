#!/usr/bin/env node

const express = require('express');
const otplib = require('otplib');
require('dotenv').config();

// Configuration
const config = {
  port: process.env.PORT || 3000,
  host: process.env.HOST || '0.0.0.0',
  otpSecret: process.env.OTP
};

// Validate required environment variables
if (!config.otpSecret) {
  console.error('Error: OTP secret key is required. Please set the OTP environment variable.');
  process.exit(1);
}

// Initialize Express app
const app = express();

// Middleware setup
app.set('view engine', 'ejs');
app.set('view options', { pretty: true });
app.use(express.static('public'));

// TOTP generation utility function
function generateTOTP () {
  try {
    const totp = otplib.authenticator.generate(config.otpSecret);
    return totp;
  } catch (error) {
    console.error('Error generating TOTP:', error.message);
    throw error;
  }
}

// Routes
app.get('/', (req, res) => {
  try {
    const totp = generateTOTP();
    console.log(`Generated TOTP: ${totp}`);

    res.render('index', { totp });
  } catch (error) {
    console.error('Error in home route:', error.message);
    res.status(500).send('Failed to generate TOTP');
  }
});

// Start server
function startServer () {
  const server = app.listen(config.port, config.host, () => {
    console.log('TOTP Web Display server is running');
    console.log(`Server: http://${config.host}:${config.port}`);
    console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
  });

  return server;
}

// Handle uncaught exceptions
process.on('uncaughtException', (error) => {
  console.error('Uncaught Exception:', error);
  process.exit(1);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection at:', promise, 'reason:', reason);
  process.exit(1);
});

// Start the application
if (require.main === module) {
  startServer();
}

module.exports = { app, config, generateTOTP };
