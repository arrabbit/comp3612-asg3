/** 
 * Summary: Handles the API routes for artist data, returning all artists or
 *          the artists from a specified country.
 *  
 * File: artist-router.js
 * Author: Anna Running Rabbit
*/

const helpers = require('./helpers.js');
const provider = require('./data-provider.js');
const artists = provider.artists;

// returns all artists
const handleAllArtists = (app) => {
    app.get('/api/artists', (req, resp) => {
        resp.json(artists);
    });
};

// returns all artists from the specified country
const handleArtistsByCountry = (app) => {
    app.get('/api/artists/:country', (req, resp) => {
        const matches = helpers.matchCountry(artists, 'Nationality', req.params.country);
        if (matches.length > 0) {
            resp.json(matches);
        } else {
            resp.json(helpers.jsonMessage(`No artists found from ${req.params.country}`));
        }
    });
};

module.exports = {
    handleAllArtists,
    handleArtistsByCountry
};