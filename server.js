

const express = require("express");

const app = express();

const artistRouter = require("./scripts/artists-router");
artistRouter.handleAllArtists(app);
artistRouter.handleArtistsByCountry(app);

const galleryRouter = require("./scripts/galleries-router");
galleryRouter.handleAllGalleries(app);
galleryRouter.handleGalleriesByCountry(app);

const paintingRouter = require("./scripts/paintings-router");
paintingRouter.handleAllPaintings(app);
paintingRouter.handleSinglePainting(app);
paintingRouter.handlePaintingsByGallery(app);
paintingRouter.handlePaintingsByArtist(app);
paintingRouter.handlePaintingsByYear(app);
paintingRouter.handlePaintingsByTitle(app);
paintingRouter.handlePaintingsByColor(app);

const port = process.env.PORT || 8080;
app.listen(port, () => {
    console.log("Server running at port=" + port);
});