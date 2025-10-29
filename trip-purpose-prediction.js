import { getAccessToken } from '../../../lib/auth.js';

/**
 * Function to predict trip purpose using Amadeus API.
 *
 * @param {Object} args - Arguments for the trip purpose prediction.
 * @param {string} args.originLocationCode - The origin location code (e.g., LON).
 * @param {string} args.destinationLocationCode - The destination location code (e.g., AMS).
 * @param {string} args.departureDate - The departure date in YYYY-MM-DD format.
 * @param {string} args.returnDate - The return date in YYYY-MM-DD format.
 * @returns {Promise<Object>} - The result of the trip purpose prediction.
 */
const executeFunction = async ({ originLocationCode, destinationLocationCode, departureDate, returnDate }) => {
  const baseUrl = 'https://test.api.amadeus.com';
  const token = await getAccessToken();
  try {
    // Construct the URL with query parameters
    const url = new URL(`${baseUrl}/v1/travel/predictions/trip-purpose`);
    url.searchParams.append('originLocationCode', originLocationCode);
    url.searchParams.append('destinationLocationCode', destinationLocationCode);
    url.searchParams.append('departureDate', departureDate);
    url.searchParams.append('returnDate', returnDate);

    // Set up headers for the request
    const headers = {
      'Authorization': `Bearer ${token}`
    };

    // Perform the fetch request
    const response = await fetch(url.toString(), {
      method: 'GET',
      headers
    });

    // Check if the response was successful
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(JSON.stringify(errorData));
    }

    // Parse and return the response data
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error predicting trip purpose:', error);
    return {
      error: `An error occurred while predicting trip purpose: ${error instanceof Error ? error.message : JSON.stringify(error)}`
    };
  }
};

/**
 * Tool configuration for predicting trip purpose using Amadeus API.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'predict_trip_purpose',
      description: 'Predict the purpose of a trip (Business or Leisure) using Amadeus API.',
      parameters: {
        type: 'object',
        properties: {
          originLocationCode: {
            type: 'string',
            description: 'The origin location code (e.g., LON).'
          },
          destinationLocationCode: {
            type: 'string',
            description: 'The destination location code (e.g., AMS).'
          },
          departureDate: {
            type: 'string',
            description: 'The departure date in YYYY-MM-DD format.'
          },
          returnDate: {
            type: 'string',
            description: 'The return date in YYYY-MM-DD format.'
          }
        },
        required: ['originLocationCode', 'destinationLocationCode', 'departureDate', 'returnDate']
      }
    }
  }
};

export { apiTool };