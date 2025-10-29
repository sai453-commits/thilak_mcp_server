import { getAccessToken } from '../../../lib/auth.js';

/**
 * Function to retrieve safety information for a given area using the Amadeus API.
 *
 * @param {Object} args - Arguments for the safety information request.
 * @param {number} args.north - The northern boundary of the area.
 * @param {number} args.west - The western boundary of the area.
 * @param {number} args.south - The southern boundary of the area.
 * @param {number} args.east - The eastern boundary of the area.
 * @returns {Promise<Object>} - The safety information for the specified area.
 */
const executeFunction = async ({ north, west, south, east }) => {
  const baseUrl = 'https://test.api.amadeus.com';
  const token = await getAccessToken();
  try {
    // Construct the URL with query parameters
    const url = new URL(`${baseUrl}/v1/safety/safety-rated-locations/by-square`);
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
    console.error('Error retrieving safety information:', error);
    return {
      error: `An error occurred while retrieving safety information: ${error instanceof Error ? error.message : JSON.stringify(error)}`
    };
  }
};

/**
 * Tool configuration for retrieving safety information from the Amadeus API.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'get_safety_info',
      description: 'Retrieve safety information for a specified area.',
      parameters: {
        type: 'object',
        properties: {
          north: {
            type: 'number',
            description: 'The northern boundary of the area.'
          },
          west: {
            type: 'number',
            description: 'The western boundary of the area.'
          },
          south: {
            type: 'number',
            description: 'The southern boundary of the area.'
          },
          east: {
            type: 'number',
            description: 'The eastern boundary of the area.'
          }
        },
        required: ['north', 'west', 'south', 'east']
      }
    }
  }
};

export { apiTool };