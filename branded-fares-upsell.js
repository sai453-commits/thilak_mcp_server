import { getAccessToken } from '../../../lib/auth.js';

/**
 * Function to perform a branded fares upsell request to the Amadeus API.
 *
 * @param {Object} args - Arguments for the upsell request.
 * @param {Object} args.flightOffers - The flight offers data for upselling.
 * @returns {Promise<Object>} - The result of the branded fares upsell request.
 */
const executeFunction = async ({ flightOffers }) => {
  const baseUrl = 'https://test.api.amadeus.com';
  const token = await getAccessToken();
  const url = `${baseUrl}/v1/shopping/flight-offers/upselling`;

  try {
    // Set up headers for the request
    const headers = {
      'Content-Type': 'application/json',
      'X-HTTP-Method-Override': 'GET',
      'Authorization': `Bearer ${token}`
    };

    // Perform the fetch request
    const response = await fetch(url, {
      method: 'POST',
      headers,
      body: JSON.stringify({ data: { type: 'flight-offers-upselling', flightOffers } })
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
    console.error('Error performing branded fares upsell:', error);
    return {
      error: `An error occurred while performing branded fares upsell: ${error instanceof Error ? error.message : JSON.stringify(error)}`
    };
  }
};

/**
 * Tool configuration for performing a branded fares upsell request to the Amadeus API.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'branded_fares_upsell',
      description: 'Perform a branded fares upsell request to the Amadeus API.',
      parameters: {
        type: 'object',
        properties: {
          flightOffers: {
            type: 'array',
            description: 'The flight offers data for upselling.'
          }
        },
        required: ['flightOffers']
      }
    }
  }
};

export { apiTool };