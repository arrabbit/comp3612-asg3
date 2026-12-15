/** 
 * Summary: Handles the API routes for gallery data, returning all galleries or
 *          the galleries from a specified country.
 *  
 * File: gallery-router.js
 * Author: Anna Running Rabbit
*/

const helpers = require('./helpers.js');
const provider = require('./data-provider.js');
const galleries = provider.galleries;

// return all galleries
const handleAllGalleries = (app) => {
    app.get('/api/galleries', (req, resp) => {
        resp.json(galleries);
    });
};

// returns all galleries from the specified country
const handleGalleriesByCountry = (app) => {
    app.get('/api/galleries/:country', (req, resp) => {
        const matches = helpers.matchCountry(galleries, 'GalleryCountry', req.params.country);
        if (matches.length > 0) {
            resp.json(matches);
        } else {
            resp.json(helpers.jsonMessage(`No galleries found in ${req.params.country}`));
        }
    });
};

module.exports = {
    handleAllGalleries,
    handleGalleriesByCountry
};