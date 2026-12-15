/** 
 * Summary: Reads the artists, galleries, and paintings JSON files from the
 *          data folder and exports them so the routers can use the data.
 *  
 * File: data-provider.js
 * Author: Anna Running Rabbit
*/
const path = require('path');
const fs = require('fs');

/* Reads the specified JSON file from the data folder and returns its contents
 * as an array.
*/
const readJSONFile = (file) => {
    const jsonPath = path.join(__dirname, '../data', file);
    const jsonData = fs.readFileSync(jsonPath, 'utf8');
    return JSON.parse(jsonData);
};

const artists = readJSONFile('artists.json');
const galleries = readJSONFile('galleries.json');
const paintings = readJSONFile('paintings-nested.json');

module.exports = {
    artists,
    galleries,
    paintings
};