import { getAccessToken } from '../../../lib/auth.js';

/**
 * Function to get flight offers pricing from Amadeus API.
 *
 * @param {Object} args - Arguments for the flight offers pricing request.
 * @param {Array} args.flightOffers - An array of flight offers to price.
 * @returns {Promise<Object>} - The result of the flight offers pricing request.
 */
const executeFunction = async ({ flightOffers }) => {
  const baseUrl = 'https://test.api.amadeus.com';
  const token = await getAccessToken();
  const url = `${baseUrl}/v1/shopping/flight-offers/pricing`;
  
  try {
    // Set up headers for the request
    const headers = {
      'Content-Type': 'application/json',
      'X-HTTP-Method-Override': 'GET',
      'Authorization': `Bearer ${token}`
    };

    // Create the request body
    const body = JSON.stringify({
      data: {
        type: "flight-offers-pricing",
        flightOffers
      }
    });

    // Perform the fetch request
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        ...headers,
        'Authorization': `Bearer ${token}`
      },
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
    console.error('Error fetching flight offers pricing:', error);
    return {
      error: `An error occurred while fetching flight offers pricing: ${error instanceof Error ? error.message : JSON.stringify(error)}`
    };
  }
};

/**
 * Tool configuration for getting flight offers pricing from Amadeus API.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'get_flight_offers_pricing',
      description: 'Get flight offers pricing from Amadeus API.',
      parameters: {
        type: 'object',
        properties: {
          flightOffers: {
            type: 'array',
            description: 'An array of flight offers to price.'
          }
        },
        required: ['flightOffers']
      }
    }
  }
};

export { apiTool };