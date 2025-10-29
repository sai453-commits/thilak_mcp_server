import { getAccessToken } from '../../../lib/auth.js';

/**
 * Function to get the nearest relevant airports based on latitude and longitude.
 *
 * @param {Object} args - Arguments for the airport search.
 * @param {number} args.latitude - The latitude of the location to search near.
 * @param {number} args.longitude - The longitude of the location to search near.
 * @returns {Promise<Object>} - The list of relevant airports within a radius of 500 km.
 */
const executeFunction = async ({ latitude, longitude }) => {
  const baseUrl = 'https://test.api.amadeus.com';
  const token = await getAccessToken();
  try {
    // Construct the URL with query parameters
    const url = new URL(`${baseUrl}/v1/reference-data/locations/airports`);
    url.searchParams.append('latitude', latitude);
    url.searchParams.append('longitude', longitude);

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
    console.error('Error fetching nearest relevant airports:', error);
    return {
      error: `An error occurred while fetching nearest relevant airports: ${error instanceof Error ? error.message : JSON.stringify(error)}`
    };
  }
};

/**
 * Tool configuration for fetching nearest relevant airports.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'get_nearest_relevant_airports',
      description: 'Fetch the nearest relevant airports based on latitude and longitude.',
      parameters: {
        type: 'object',
        properties: {
          latitude: {
            type: 'number',
            description: 'The latitude of the location to search near.'
          },
          longitude: {
            type: 'number',
            description: 'The longitude of the location to search near.'
          }
        },
        required: ['latitude', 'longitude']
      }
    }
  }
};

export { apiTool };