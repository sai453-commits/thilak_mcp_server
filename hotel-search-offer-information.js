import { getAccessToken } from '../../../lib/auth.js';

/**
 * Function to get hotel offer information from Amadeus API.
 *
 * @param {Object} args - Arguments for the hotel offer search.
 * @param {string} args.offerId - The ID of the hotel offer to retrieve information for.
 * @returns {Promise<Object>} - The result of the hotel offer information request.
 */
const executeFunction = async ({ offerId }) => {
  const baseUrl = 'https://test.api.amadeus.com';
  const token = await getAccessToken();
  try {
    // Construct the URL for the hotel offer
    const url = `${baseUrl}/v2/shopping/hotel-offers/${offerId}`;

    // Set up headers for the request
    const headers = {
      'Authorization': `Bearer ${token}`
    };

    // Perform the fetch request
    const response = await fetch(url, {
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
    console.error('Error fetching hotel offer information:', error);
    return {
      error: `An error occurred while fetching hotel offer information: ${error instanceof Error ? error.message : JSON.stringify(error)}`
    };
  }
};

/**
 * Tool configuration for fetching hotel offer information from Amadeus API.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'get_hotel_offer_info',
      description: 'Get hotel offer information from Amadeus API.',
      parameters: {
        type: 'object',
        properties: {
          offerId: {
            type: 'string',
            description: 'The ID of the hotel offer to retrieve information for.'
          }
        },
        required: ['offerId']
      }
    }
  }
};

export { apiTool };