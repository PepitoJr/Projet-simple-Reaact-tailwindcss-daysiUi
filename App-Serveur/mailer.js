const nodemailer = require('nodemailer');

const transport = nodemailer.createTransport({
    service: 'Gmail',
    auth: {
        user: 'test@gmail.com',
        pass: 'PWD'
    }
});

module.exports = transport;
