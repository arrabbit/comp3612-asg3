/** 
 * Summary: Handles the API routes for painting data, returning all paintings,
 *          a single painting, or paintings filtered by gallery, artist, year,
 *          title, or dominant color.
 *  
 * File: painting-router.js
 * Author: Anna Running Rabbit
*/

const helpers = require('./helpers.js');
const provider = require('./data-provider.js');
const paintings = provider.paintings;

// returns all paintings
const handleAllPaintings = (app) => {
    app.get('/api/paintings', (req, resp) => {
        resp.json(paintings);
    });
};

// returns the single painting with the specified ID
const handleSinglePainting = (app) => {
    app.get('/api/painting/:id', (req, resp) => {
        const id = Number(req.params.id);
        const match = paintings.find(p => p.paintingID === id);
        if (match) {
            resp.json(match);
        } else {
            resp.json(helpers.jsonMessage(`No painting found with ID ${req.params.id}`));
        }
    });
};

// returns the paintings whose gallery id matches the specified ID
const handlePaintingsByGallery = (app) => {
    app.get('/api/painting/gallery/:id', (req, resp) => {
        const galleryId = Number(req.params.id);
        const matches = paintings.filter(p => p.gallery.galleryID === galleryId);
        if (matches.length > 0) {
            resp.json(matches);
        } else {
            resp.json(helpers.jsonMessage(`No paintings found for gallery id ${req.params.id}`));
        }
    });
};

// returns the paintings whose artist id matches the specified ID
const handlePaintingsByArtist = (app) => {
    app.get('/api/painting/artist/:id', (req, resp) => {
        const artistId = Number(req.params.id);
        const matches = paintings.filter(p => p.artist.artistID === artistId);
        if (matches.length > 0) {
            resp.json(matches);
        } else {
            resp.json(helpers.jsonMessage(`No paintings found for artist id ${req.params.id}`));
        }
    });
};

// returns the paintings whose yearOfWork is within the specified range
const handlePaintingsByYear = (app) => {
    app.get('/api/painting/year/:min/:max', (req, resp) => {
        const min = Number(req.params.min);
        const max = Number(req.params.max);
        const matches = paintings.filter(p => p.yearOfWork >= min && p.yearOfWork <= max);
        if (matches.length > 0) {
            resp.json(matches);
        } else {
            resp.json(helpers.jsonMessage(`No paintings found between years ${req.params.min} and ${req.params.max}`));
        }
    });
};

// returns the paintings whose title contains the specified string
const handlePaintingsByTitle = (app) => {
    app.get('/api/painting/title/:text', (req, resp) => {
        const text = req.params.text.toLowerCase();
        const matches = paintings.filter(p =>
            p.title.toLowerCase().includes(text)
        );
        if (matches.length > 0) {
            resp.json(matches);
        } else {
            resp.json(helpers.jsonMessage(`No paintings found with title containing "${req.params.text}"`));
        }
    });
};

// returns the paintings with a dominant color whose name matches the specified string
const handlePaintingsByColor = (app) => {
    app.get('/api/painting/color/:name', (req, resp) => {
        const name = req.params.name.toLowerCase();
        const matches = paintings.filter(p =>
            p.details.annotation.dominantColors.find(c => c.name.toLowerCase() === name)
        );
        if (matches.length > 0) {
            resp.json(matches);
        } else {
            resp.json(helpers.jsonMessage(`No paintings found with dominant color "${req.params.name}"`));
        }
    });
};

module.exports = {
    handleAllPaintings,
    handleSinglePainting,
    handlePaintingsByGallery,
    handlePaintingsByArtist,
    handlePaintingsByYear,
    handlePaintingsByTitle,
    handlePaintingsByColor
};