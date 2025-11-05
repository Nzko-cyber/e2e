const fs = require('fs');
const https = require('https');
const path = require('path');
const { exec } = require('child_process');

const ALLURE_RESULTS_DIRECTORY = path.join(__dirname, 'allure-results');
const BASE_URL = 'dev-testops-falcon.datamicron.com';
const PROJECT_ID = 'phoenixwebui';
const ACCESS_TOKEN = process.env.ACCESS_TOKEN
const CSRF_TOKEN = process.env.CSRF_TOKEN

function getFormDataBoundary() {
  return '----WebKitFormBoundary' + Math.random().toString(16).slice(2);
}

function buildMultipartFormData(files, boundary) {
  const formParts = [];

  for (const filePath of files) {
    const fileName = path.basename(filePath);
    const fileContent = fs.readFileSync(filePath);

    formParts.push(Buffer.from(`--${boundary}\r\n`));
    formParts.push(Buffer.from(`Content-Disposition: form-data; name="files[]"; filename="${fileName}"\r\n`));
    formParts.push(Buffer.from(`Content-Type: application/octet-stream\r\n\r\n`));
    formParts.push(fileContent);
    formParts.push(Buffer.from(`\r\n`));
  }

  formParts.push(Buffer.from(`--${boundary}--\r\n`));
  return Buffer.concat(formParts);
}

function sendResults(files) {
  return new Promise((resolve, reject) => {
    const boundary = getFormDataBoundary();
    const body = buildMultipartFormData(files, boundary);

    const options = {
      hostname: BASE_URL,
      path: `/allure-api/allure-docker-service/send-results?project_id=${PROJECT_ID}`,
      method: 'POST',
      headers: {
        'Content-Type': `multipart/form-data; boundary=${boundary}`,
        'Content-Length': body.length,
        'Cookie': `access_token_cookie=${ACCESS_TOKEN}`,
        'X-CSRF-TOKEN': CSRF_TOKEN
      },
      rejectUnauthorized: false
    };

    const req = https.request(options, res => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        console.log(` Upload status: ${res.statusCode}`);
        console.log(data);
        if (res.statusCode === 200) resolve();
        else reject(new Error('Upload failed'));
      });
    });

    req.on('error', reject);
    req.write(body);
    req.end();
  });
}

function generateReport() {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: BASE_URL,
      path: `/allure-api/allure-docker-service/generate-report?project_id=${PROJECT_ID}`,
      method: 'GET',
      headers: {
        'Cookie': `access_token_cookie=${ACCESS_TOKEN}`,
        'X-CSRF-TOKEN': CSRF_TOKEN
      },
      rejectUnauthorized: false
    };

    https.get(options, res => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        console.log(` Report generation status: ${res.statusCode}`);
        console.log(data);
        resolve();
      });
    }).on('error', reject);
  });
}

function openReport() {
  const url = `https://${BASE_URL}/allure-ui/allure-docker-service-ui/projects/${PROJECT_ID}`;
  const cmd = process.platform === 'win32'
    ? `start ${url}`
    : process.platform === 'darwin'
    ? `open ${url}`
    : `xdg-open ${url}`;
  exec(cmd);
}

(async () => {
  try {
    const files = fs.readdirSync(ALLURE_RESULTS_DIRECTORY)
      .map(file => path.join(ALLURE_RESULTS_DIRECTORY, file))
      .filter(filePath => fs.statSync(filePath).isFile());

    if (files.length === 0) {
      console.error('❌ No files to send in allure-results/');
      process.exit(1);
    }

    console.log(' Sending results...');
    await sendResults(files);

    console.log(' Generating report...');
    await generateReport();

    console.log(' Opening report...');
    openReport();
  } catch (err) {
    console.error(' Error:', err.message);
    process.exit(1);
  }
})();
