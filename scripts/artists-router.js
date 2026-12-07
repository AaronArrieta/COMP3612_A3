
const {artists} = require("./data-provider.js");
const {sendResults} = require("./helpers.js");

const handleAllArtists = (app) => {
    app.get("/api/artists", (req, resp) => {
        resp.json(artists);
    });
};

const handleArtistsByCountry = (app) => {
    app.get("/api/artists/:country", (req, resp) => {
        const country = req.params.country.toLowerCase();
        const matches = artists.filter(artist =>
            artist.Nationality.toLowerCase() === country);

        sendResults(resp, matches, `No artists found from country ${req.params.country}`);
    });

};

module.exports = {
    handleAllArtists,
    handleArtistsByCountry
};