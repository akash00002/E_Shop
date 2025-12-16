/**
 * Import function triggers from their respective submodules:
 *
 * const {onCall} = require("firebase-functions/v2/https");
 * const {onDocumentWritten} = require("firebase-functions/v2/firestore");
 *
 * See a full list of supported triggers at https://firebase.google.com/docs/functions
 */

const { setGlobalOptions } = require("firebase-functions");
const { onRequest } = require("firebase-functions/https");
const logger = require("firebase-functions/logger");

// For cost control, you can set the maximum number of containers that can be
// running at the same time. This helps mitigate the impact of unexpected
// traffic spikes by instead downgrading performance.
setGlobalOptions({ maxInstances: 10 });

// Create and deploy your first functions
// https://firebase.google.com/docs/functions/get-started

// --- FIX START: UNCOMMENTING AND EXPORTING THE FUNCTION ---
// The name you export (e.g., apiEndpoint) becomes the function name in the cloud.
exports.apiEndpoint = onRequest((request, response) => {
    // Log a message to the Firebase console for debugging
    logger.info("API request received!", { structuredData: true });

    // Check if the request is a GET request
    if (request.method === 'GET') {
        response.status(200).json({
            message: "Welcome to your Firebase API!",
            method: request.method
        });
    } else {
        // Handle other methods or invalid requests
        response.status(405).send("Method Not Allowed");
    }
});
// --- FIX END ---