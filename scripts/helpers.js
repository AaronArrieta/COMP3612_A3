const jsonMessage = (msg) => {
    return {message: msg};
};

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