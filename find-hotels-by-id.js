import { getAccessToken } from '../../../lib/auth.js';

/**
 * Function to find hotels by their unique IDs using the Amadeus API.
 *
 * @param {Object} args - Arguments for the hotel search.
 * @param {string} args.hotelIds - The Amadeus unique hotel code(s), separated by commas if multiple.
 * @returns {Promise<Object>} - The result of the hotel search.
 */
const executeFunction = async ({ hotelIds }) => {
  const baseUrl = 'https://test.api.amadeus.com';
  const token = await getAccessToken();
  try {
    // Construct the URL with query parameters
    const url = new URL(`${baseUrl}/v1/reference-data/locations/hotels/by-hotels`);
    url.searchParams.append('hotelIds', hotelIds);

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
    console.error('Error finding hotels:', error);
    return {
      error: `An error occurred while finding hotels: ${error instanceof Error ? error.message : JSON.stringify(error)}`
    };
  }
};

/**
 * Tool configuration for finding hotels by ID using the Amadeus API.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'find_hotels_by_id',
      description: 'Find hotels by their unique IDs using the Amadeus API.',
      parameters: {
        type: 'object',
        properties: {
          hotelIds: {
            type: 'string',
            description: 'The Amadeus unique hotel code(s), separated by commas if multiple.'
          }
        },
        required: ['hotelIds']
      }
    }
  }
};

export { apiTool };