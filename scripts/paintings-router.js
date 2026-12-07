
const {paintings} = require("./data-provider.js");
const {sendResults, jsonMessage} = require("./helpers.js");

const handleAllPaintings = (app) => {
    app.get("/api/paintings", (req, resp) => {
        resp.json(paintings);
    });
};

const handleSinglePainting = (app) => {
    app.get("/api/painting/:id", (req, resp) => {
        const idToFind = Number(req.params.id);
        const match = paintings.find(painting => painting.paintingID === idToFind);

        if (match) {
            resp.json(match);
        } else {
            resp.json(jsonMessage(`No painting found with the id ${req.params.id}`));
        }
    });
};

const handlePaintingsByGallery = (app) => {
    app.get("/api/painting/gallery/:id", (req, resp) => {
        const idToFind = Number(req.params.id);
        const matches = paintings.filter(painting => painting.gallery.galleryID === idToFind);

        sendResults(resp, matches,`No paintings found for gallery id ${req.params.id}`);
    });
};

const handlePaintingsByArtist = (app) => {
    app.get("/api/painting/artist/:id", (req, resp) => {
        const idToFind = Number(req.params.id);
        const matches = paintings.filter(painting => painting.artist.artistID === idToFind);

        sendResults(resp, matches,`No paintings found for artist id ${req.params.id}`);
    });
};

const handlePaintingsByYear = (app) => {
    app.get("/api/painting/year/:min/:max", (req, resp) => {
        const min = Number(req.params.min);
        const max = Number(req.params.max);
        const matches = paintings.filter(painting => painting.yearOfWork >= min && painting.yearOfWork <= max);

        sendResults(resp, matches, `No paintings found between ${req.params.min} and ${req.params.max}`);
    });
};

const handlePaintingsByTitle = (app) => {
    app.get("/api/painting/title/:text", (req, resp) => {
        const text = req.params.text.toLowerCase();
        const matches = paintings.filter(painting => painting.title.toLowerCase().includes(text));

        sendResults(resp, matches, `No paintings found with the title containing ${req.params.text}`);
    });
};

const handlePaintingsByColor = (app) => {
    app.get("/api/painting/color/:name", (req, resp) => {
        const colorName = req.params.name.toLowerCase();
        const matches = paintings.filter(painting => painting.details.annotation.dominantColors.some(color => color.name.toLowerCase() === colorName));

        sendResults(resp, matches, `No paintings found with the color ${req.params.name}`);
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