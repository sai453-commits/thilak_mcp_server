import { getAccessToken } from '../../../lib/auth.js';

/**
 * Function to search for hotels and retrieve availability and rates information from Amadeus API.
 *
 * @param {Object} args - Arguments for the hotel search.
 * @param {string} args.hotelIds - The IDs of the hotels to search for.
 * @param {number} [args.adults=1] - The number of adults for the search.
 * @returns {Promise<Object>} - The result of the hotel search.
 */
const executeFunction = async ({ hotelIds, adults = 1 }) => {
  const baseUrl = 'https://test.api.amadeus.com';
  const token = await getAccessToken();
  try {
    // Construct the URL with query parameters
    const url = new URL(`${baseUrl}/v3/shopping/hotel-offers`);
    url.searchParams.append('hotelIds', hotelIds);
    url.searchParams.append('adults', adults.toString());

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
    console.error('Error searching for hotels:', error);
    return {
      error: `An error occurred while searching for hotels: ${error instanceof Error ? error.message : JSON.stringify(error)}`
    };
  }
};

/**
 * Tool configuration for searching hotels in Amadeus API.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'hotel_search',
      description: 'Search for hotels and retrieve availability and rates information.',
      parameters: {
        type: 'object',
        properties: {
          hotelIds: {
            type: 'string',
            description: 'The IDs of the hotels to search for.'
          },
          adults: {
            type: 'integer',
            description: 'The number of adults for the search.'
          }
        },
        required: ['hotelIds']
      }
    }
  }
};

export { apiTool };