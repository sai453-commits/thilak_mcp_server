import { getAccessToken } from '../../../lib/auth.js';

/**
 * Function to retrieve Points of Interest by square from the Amadeus API.
 *
 * @param {Object} args - Arguments for the request.
 * @param {number} args.north - The northern latitude boundary.
 * @param {number} args.west - The western longitude boundary.
 * @param {number} args.south - The southern latitude boundary.
 * @param {number} args.east - The eastern longitude boundary.
 * @returns {Promise<Object>} - The response containing points of interest.
 */
const executeFunction = async ({ north, west, south, east }) => {
  const baseUrl = 'https://test.api.amadeus.com';
  const token = await getAccessToken();
  try {
    // Construct the URL with query parameters
    const url = new URL(`${baseUrl}/v1/reference-data/locations/pois/by-square`);
    url.searchParams.append('north', north);
    url.searchParams.append('west', west);
    url.searchParams.append('south', south);
    url.searchParams.append('east', east);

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
 * Tool configuration for retrieving Points of Interest by square from the Amadeus API.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'get_points_of_interest',
      description: 'Retrieve Points of Interest by square from the Amadeus API.',
      parameters: {
        type: 'object',
        properties: {
          north: {
            type: 'number',
            description: 'The northern latitude boundary.'
          },
          west: {
            type: 'number',
            description: 'The western longitude boundary.'
          },
          south: {
            type: 'number',
            description: 'The southern latitude boundary.'
          },
          east: {
            type: 'number',
            description: 'The eastern longitude boundary.'
          }
        },
        required: ['north', 'west', 'south', 'east']
      }
    }
  }
};

export { apiTool };