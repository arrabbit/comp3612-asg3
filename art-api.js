/** 
 * Summary: Main server file for the Art API. Creates the Express app, sets up
 *          the routes for paintings, artists, and galleries, and starts the
 *          server.
 *  
 * File: art-api.js
 * Author: Anna Running Rabbit
*/

const express = require('express');
const app = express();
const artistRouter = require('./scripts/artist-router.js');
const galleryRouter = require('./scripts/gallery-router.js');
const paintingRouter = require('./scripts/painting-router.js');

artistRouter.handleAllArtists(app);
artistRouter.handleArtistsByCountry(app);
galleryRouter.handleAllGalleries(app);
galleryRouter.handleGalleriesByCountry(app);
paintingRouter.handleAllPaintings(app);
paintingRouter.handleSinglePainting(app);
paintingRouter.handlePaintingsByGallery(app);
paintingRouter.handlePaintingsByArtist(app);
paintingRouter.handlePaintingsByYear(app);
paintingRouter.handlePaintingsByTitle(app);
paintingRouter.handlePaintingsByColor(app);

const port = process.env.PORT || 8080;

app.listen(port, () => {
    console.log(`Server listening on port ${port}`);
});