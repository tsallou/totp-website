#!/usr/bin/env node

const express = require('express');
const otplib =  require('otplib');

require('dotenv').config()

const OTP = process.env.OTP;

//setup express app 
let app = express()

app.set('view engine', 'ejs');

app.use(express.static('public'));


//home
app.get('/', (req, res) => {
    const totp = otplib.authenticator.generate(OTP)
    try {
        const isValid = otplib.authenticator.check(totp, OTP);
      } catch (err) {
        console.error(err);
      }
    console.log(totp);
    res.render('index', { totp: totp });
});

//server listens to port 3000
app.listen(3000, '0.0.0.0');
