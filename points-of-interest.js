import { getAccessToken } from '../../../lib/auth.js';

/**
 * Function to retrieve points of interest from the Amadeus API.
 *
 * @param {Object} args - Arguments for the points of interest retrieval.
 * @param {number} args.latitude - The latitude for the search location.
 * @param {number} args.longitude - The longitude for the search location.
 * @param {number} args.radius - The radius (in kilometers) for the search area.
 * @returns {Promise<Object>} - The result of the points of interest retrieval.
 */
const executeFunction = async ({ latitude, longitude, radius }) => {
  const baseUrl = 'https://test.api.amadeus.com';
  const token = await getAccessToken();
  try {
    // Construct the URL with query parameters
    const url = new URL(`${baseUrl}/v1/reference-data/locations/pois`);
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
    console.error('Error retrieving points of interest:', error);
    return {
      error: `An error occurred while retrieving points of interest: ${error instanceof Error ? error.message : JSON.stringify(error)}`
    };
  }
};

/**
 * Tool configuration for retrieving points of interest from the Amadeus API.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'get_points_of_interest',
      description: 'Retrieve points of interest from the Amadeus API.',
      parameters: {
        type: 'object',
        properties: {
          latitude: {
            type: 'number',
            description: 'The latitude for the search location.'
          },
          longitude: {
            type: 'number',
            description: 'The longitude for the search location.'
          },
          radius: {
            type: 'number',
            description: 'The radius (in kilometers) for the search area.'
          }
        },
        required: ['latitude', 'longitude', 'radius']
      }
    }
  }
};

export { apiTool };