const http = require('http');
const querystring = require('querystring');

const postData = querystring.stringify({
    username: 'testuser_' + Date.now(),
    password: 'testpassword',
    role: 'user'
});

const options = {
    hostname: 'localhost',
    port: 8000,
    path: '/register',
    method: 'POST',
    headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'Content-Length': Buffer.byteLength(postData)
    }
};

const req = http.request(options, (res) => {
    console.log(`STATUS: ${res.statusCode}`);
    let data = '';
    res.on('data', (chunk) => {
        data += chunk;
    });
    res.on('end', () => {
        console.log('BODY: ' + data);
    });
});

req.on('error', (e) => {
    console.error(`problem with request: ${e.message}`);
});

req.write(postData);
req.end();
