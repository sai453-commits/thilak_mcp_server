import { getAccessToken } from '../../../lib/auth.js';

/**
 * Function to search for tours and activities using the Amadeus API.
 *
 * @param {Object} args - Arguments for the search.
 * @param {number} args.latitude - The latitude for the search location.
 * @param {number} args.longitude - The longitude for the search location.
 * @param {number} [args.radius=1] - The radius (in kilometers) for the search.
 * @returns {Promise<Object>} - The result of the tours and activities search.
 */
const executeFunction = async ({ latitude, longitude, radius = 1 }) => {
  const baseUrl = 'https://test.api.amadeus.com';
  const token = await getAccessToken();
  try {
    // Construct the URL with query parameters
    const url = new URL(`${baseUrl}/v1/shopping/activities`);
    url.searchParams.append('latitude', latitude);
    url.searchParams.append('longitude', longitude);
    url.searchParams.append('radius', radius.toString());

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
    console.error('Error searching for tours and activities:', error);
    return {
      error: `An error occurred while searching for tours and activities: ${error instanceof Error ? error.message : JSON.stringify(error)}`
    };
  }
};

/**
 * Tool configuration for searching tours and activities using the Amadeus API.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'search_tours_and_activities',
      description: 'Search for tours and activities using the Amadeus API.',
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
            description: 'The radius (in kilometers) for the search.'
          }
        },
        required: ['latitude', 'longitude']
      }
    }
  }
};

export { apiTool };