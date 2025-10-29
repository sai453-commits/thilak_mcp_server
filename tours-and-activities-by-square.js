import { getAccessToken } from '../../../lib/auth.js';

/**
 * Function to retrieve tours and activities by geographical square.
 *
 * @param {Object} args - Arguments for the activity search.
 * @param {number} args.north - The northern boundary of the square.
 * @param {number} args.west - The western boundary of the square.
 * @param {number} args.south - The southern boundary of the square.
 * @param {number} args.east - The eastern boundary of the square.
 * @returns {Promise<Object>} - The result of the tours and activities search.
 */
const executeFunction = async ({ north, west, south, east }) => {
  const baseUrl = 'https://test.api.amadeus.com';
  const token = await getAccessToken();
  try {
    // Construct the URL with query parameters
    const url = new URL(`${baseUrl}/v1/shopping/activities/by-square`);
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
    console.error('Error retrieving tours and activities:', error);
    return {
      error: `An error occurred while retrieving tours and activities: ${error instanceof Error ? error.message : JSON.stringify(error)}`
    };
  }
};

/**
 * Tool configuration for retrieving tours and activities by square.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'get_tours_and_activities',
      description: 'Retrieve tours and activities by geographical square.',
      parameters: {
        type: 'object',
        properties: {
          north: {
            type: 'number',
            description: 'The northern boundary of the square.'
          },
          west: {
            type: 'number',
            description: 'The western boundary of the square.'
          },
          south: {
            type: 'number',
            description: 'The southern boundary of the square.'
          },
          east: {
            type: 'number',
            description: 'The eastern boundary of the square.'
          }
        },
        required: ['north', 'west', 'south', 'east']
      }
    }
  }
};

export { apiTool };