const {galleries} = require("./data-provider");
const {sendResults} = require("./helpers");

const handleAllGalleries = (app) => {
    app.get("/api/galleries", (req, resp) => {
        resp.json(galleries);
    });
};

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