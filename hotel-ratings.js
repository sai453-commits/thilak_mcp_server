import { getAccessToken } from '../../../lib/auth.js';

/**
 * Function to get hotel ratings based on automated sentiment analysis.
 *
 * @param {Object} args - Arguments for the hotel ratings request.
 * @param {string} args.hotelIds - Comma-separated list of hotel IDs to retrieve ratings for.
 * @returns {Promise<Object>} - The result of the hotel ratings request.
 */
const executeFunction = async ({ hotelIds }) => {
  const baseUrl = 'https://test.api.amadeus.com';
  const token = await getAccessToken();
  try {
    // Construct the URL with query parameters
    const url = new URL(`${baseUrl}/v2/e-reputation/hotel-sentiments`);
    url.searchParams.append('hotelIds', hotelIds);

    // Set up headers for the request
    const headers = {
      'Content-Type': 'application/json'
    };

    // If a token is provided, add it to the Authorization header
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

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
    console.error('Error fetching hotel ratings:', error);
    return {
      error: `An error occurred while fetching hotel ratings: ${error instanceof Error ? error.message : JSON.stringify(error)}`
    };
  }
};

/**
 * Tool configuration for fetching hotel ratings.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'get_hotel_ratings',
      description: 'Fetch hotel ratings based on automated sentiment analysis.',
      parameters: {
        type: 'object',
        properties: {
          hotelIds: {
            type: 'string',
            description: 'Comma-separated list of hotel IDs to retrieve ratings for.'
          }
        },
        required: ['hotelIds']
      }
    }
  }
};

export { apiTool };