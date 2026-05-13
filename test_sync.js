const axios = require('axios');
const GOOGLE_SHEET_URL = 'https://script.google.com/macros/s/AKfycbyBWnJzepECwrN92bKfuMnjJ0GFns2baXE6eyY0B3Uh-o5eaU_vt0RF5xecwOwvGqt0/exec';

const testData = {
    name: "Debug User",
    email: "debug@test.com",
    userType: "Pro Founder",
    organization: "Test Org",
    city: "Bengaluru",
    pitch: "Testing sync from Node.js script",
    source: "Direct",
    referralCode: "TEST12",
    position: 99
};

async function test() {
    try {
        console.log('Testing connection to:', GOOGLE_SHEET_URL);
        const response = await axios.post(GOOGLE_SHEET_URL, testData);
        console.log('Status:', response.status);
        console.log('Data:', response.data);
    } catch (error) {
        console.error('Error:', error.message);
        if (error.response) {
            console.error('Response Status:', error.response.status);
            console.error('Response Data:', error.response.data);
        }
    }
}

test();
