import { getAccessToken } from '../../../lib/auth.js';

/**
 * Function to retrieve safety ratings for locations from the Amadeus API.
 *
 * @param {Object} args - Arguments for the safety rating request.
 * @param {number} args.latitude - The latitude of the location.
 * @param {number} args.longitude - The longitude of the location.
 * @param {number} [args.radius=2] - The radius in kilometers to search for safety ratings.
 * @returns {Promise<Object>} - The result of the safety rating request.
 */
const executeFunction = async ({ latitude, longitude, radius = 2 }) => {
  const baseUrl = 'https://test.api.amadeus.com';
  const token = await getAccessToken();
  try {
    // Construct the URL with query parameters
    const url = new URL(`${baseUrl}/v1/safety/safety-rated-locations`);
    url.searchParams.append('latitude', latitude);
    url.searchParams.append('longitude', longitude);
    url.searchParams.append('radius', radius);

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
    console.error('Error retrieving safety ratings:', error);
    return {
      error: `An error occurred while retrieving safety ratings: ${error instanceof Error ? error.message : JSON.stringify(error)}`
    };
  }
};

/**
 * Tool configuration for retrieving safety ratings from the Amadeus API.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'get_safety_ratings',
      description: 'Retrieve safety ratings for locations from the Amadeus API.',
      parameters: {
        type: 'object',
        properties: {
          latitude: {
            type: 'number',
            description: 'The latitude of the location.'
          },
          longitude: {
            type: 'number',
            description: 'The longitude of the location.'
          },
          radius: {
            type: 'number',
            description: 'The radius in kilometers to search for safety ratings.'
          }
        },
        required: ['latitude', 'longitude']
      }
    }
  }
};

export { apiTool };