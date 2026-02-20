require('dotenv').config();
const express = require('express');
const twilio = require('twilio');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

// Your Twilio Credentials (Get these from twilio.com console)
const accountSid = process.env.TWILIO_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const client = new twilio(accountSid, authToken); 

app.post('/send-sms', async (req, res) => {
    const { name, email, number, message } = req.body;

    const textContent = `New Form Entry:\nName: ${name}\nEmail: ${email}\nPhone: ${number}\nMsg: ${message}`;

    try {
        const result = await client.messages.create({
            body: textContent,
            from: 'YOUR_TWILIO_PHONE_NUMBER', // e.g., '+1234567890'
            to: '+918446012189' // Your receiving number
        });
        res.status(200).send({ success: true, sid: result.sid });
    } catch (error) {
        console.error(error);
        res.status(500).send({ success: false, error: error.message });
    }
});

const PORT = process.env.PORT || 3000;

if (!accountSid || !authToken) {
    console.warn('TWILIO credentials missing: set TWILIO_SID and TWILIO_AUTH_TOKEN in .env');
}

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
