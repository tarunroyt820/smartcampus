const http = require('http');

function postRequest(path, data) {
    const dataString = JSON.stringify(data);
    const options = {
        hostname: 'localhost',
        port: 3000,
        path: path,
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Content-Length': dataString.length
        }
    };

    const req = http.request(options, (res) => {
        console.log(`STATUS: ${res.statusCode}`);
        res.setEncoding('utf8');
        res.on('data', (chunk) => {
            console.log(`BODY: ${chunk}`);
        });
        res.on('end', () => {
            console.log('No more data in response.');
        });
    });

    req.on('error', (e) => {
        console.error(`problem with request: ${e.message}`);
    });

    req.write(dataString);
    req.end();
}

console.log("Testing /login...");
postRequest('/login', { regno: "21BCS005" });

setTimeout(() => {
    console.log("\nTesting /route...");
    postRequest('/route', { src: 0, dest: 1 });
}, 1000);
