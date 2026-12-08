const fs = require('fs');
const path = require("path");

// reads JSON file from data folder and returns it as a JS object/array
const readJsonFile = (filename) => {
    const jsonPath = path.join(__dirname, '../data', filename);
    const jsonData = fs.readFileSync(jsonPath, 'utf8');
    return JSON.parse(jsonData);
};

const artists = readJsonFile('artists.json');
const galleries = readJsonFile('galleries.json');
const paintings = readJsonFile('paintings-nested.json');

module.exports = {
    artists,
    galleries,
    paintings
};