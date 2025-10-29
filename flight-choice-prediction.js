import { getAccessToken } from '../../../lib/auth.js';

/**
 * Function to predict flight choices using the Amadeus API.
 *
 * @param {Object} args - Arguments for the flight choice prediction.
 * @param {string} args.originLocationCode - The IATA code of the origin location.
 * @param {string} args.destinationLocationCode - The IATA code of the destination location.
 * @param {number} args.adults - The number of adults traveling.
 * @param {string} args.departureDate - The departure date in YYYY-MM-DD format.
 * @returns {Promise<Object>} - The result of the flight choice prediction.
 */
const executeFunction = async ({ originLocationCode, destinationLocationCode, adults, departureDate }) => {
  const baseUrl = 'https://test.api.amadeus.com';
  const token = await getAccessToken();
  const url = `${baseUrl}/v2/shopping/flight-offers/prediction`;

  const body = JSON.stringify({
    originLocationCode,
    destinationLocationCode,
    adults,
    departureDate
  });

  try {
    const headers = {
      'Content-Type': 'application/json',
      'X-HTTP-Method-Override': 'GET',
      'Authorization': `Bearer ${token}`
    };

    // If a token is provided, add it to the Authorization header
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const response = await fetch(url, {
      method: 'POST',
      headers,
      body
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
    console.error('Error predicting flight choices:', error);
    return {
      error: `An error occurred while predicting flight choices: ${error instanceof Error ? error.message : JSON.stringify(error)}`
    };
  }
};

/**
 * Tool configuration for predicting flight choices using the Amadeus API.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'predict_flight_choices',
      description: 'Predict flight choices using the Amadeus API.',
      parameters: {
        type: 'object',
        properties: {
          originLocationCode: {
            type: 'string',
            description: 'The IATA code of the origin location.'
          },
          destinationLocationCode: {
            type: 'string',
            description: 'The IATA code of the destination location.'
          },
          adults: {
            type: 'integer',
            description: 'The number of adults traveling.'
          },
          departureDate: {
            type: 'string',
            description: 'The departure date in YYYY-MM-DD format.'
          }
        },
        required: ['originLocationCode', 'destinationLocationCode', 'adults', 'departureDate']
      }
    }
  }
};

export { apiTool };