import { getAccessToken } from '../../../lib/auth.js';

/**
 * Function to get hotel offers by hotel ID from Amadeus API.
 *
 * @param {Object} args - Arguments for the hotel offers request.
 * @param {string} args.hotelId - The ID of the hotel to search for offers.
 * @returns {Promise<Object>} - The result of the hotel offers search.
 */
const executeFunction = async ({ hotelId }) => {
  const baseUrl = 'https://test.api.amadeus.com';
  const token = await getAccessToken();
  try {
    // Construct the URL with query parameters
    const url = new URL(`${baseUrl}/v2/shopping/hotel-offers/by-hotel`);
    url.searchParams.append('hotelId', hotelId);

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
    console.error('Error fetching hotel offers:', error);
    return {
      error: `An error occurred while fetching hotel offers: ${error instanceof Error ? error.message : JSON.stringify(error)}`
    };
  }
};

/**
 * Tool configuration for fetching hotel offers by hotel ID from Amadeus API.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'get_hotel_offers',
      description: 'Get hotel offers by hotel ID from Amadeus API.',
      parameters: {
        type: 'object',
        properties: {
          hotelId: {
            type: 'string',
            description: 'The ID of the hotel to search for offers.'
          }
        },
        required: ['hotelId']
      }
    }
  }
};

export { apiTool };