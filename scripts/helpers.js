//Helper functions

// For error messages in the JSON format
const jsonMessage = (msg) => {
    return {message: msg};
};

// Sends matching results or JSON "Not found" message
const sendResults = (resp, results, notFoundMessage) => {
    if (results.length > 0) {
        resp.json(results);
    } else {
        resp.json(jsonMessage(notFoundMessage));
    }
};

module.exports = {
    jsonMessage,
    sendResults
}