const {galleries} = require("./data-provider");
const {sendResults} = require("./helpers");

// return all galleries
const handleAllGalleries = (app) => {
    app.get("/api/galleries", (req, resp) => {
        resp.json(galleries);
    });
};

// returns all galleries with the selected country (case sensitive)
handleGalleriesByCountry = (app) => {
    app.get("/api/galleries/:country", (req, resp) => {
        const country = req.params.country.toLowerCase();
        const matches = galleries.filter(gallery => gallery.GalleryCountry.toLowerCase() === country);

        sendResults(resp, matches, `No galleries found from ${req.params.country}`);
        });
};

module.exports = {
    handleAllGalleries,
    handleGalleriesByCountry
};