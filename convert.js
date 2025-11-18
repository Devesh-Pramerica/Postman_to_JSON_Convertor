console.log('Starting conversion...');

const postmanToOpenApi = require('postman-to-openapi');
const path = require('path');
const fs = require('fs');

const inputFile = path.join(__dirname, 'collection.json');
const outputFile = path.join(__dirname, 'openapi.json');

// Validate JSON first
try {
  const data = fs.readFileSync(inputFile, 'utf8');
  JSON.parse(data);
  console.log('JSON is valid, starting conversion...');
} catch (err) {
  console.error('Invalid JSON in collection.json:', err.message);
  console.log('Please export a fresh collection from Postman.');
  process.exit(1);
}

postmanToOpenApi(inputFile, outputFile, {defaultTag: 'General'})
  .then(() => {
    console.log('Conversion complete! OpenAPI spec saved to:', outputFile);
  })
  .catch(err => {
    console.error('Error during conversion:', err);
  });
