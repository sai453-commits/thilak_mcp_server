import { getAccessToken } from '../../../lib/auth.js';

/**
 * Function to retrieve airline destinations from the Amadeus API.
 *
 * @param {Object} args - Arguments for the airline destinations request.
 * @param {string} args.airlineCode - The IATA code of the airline.
 * @param {number} [args.max=2] - The maximum number of destinations to return.
 * @returns {Promise<Object>} - The result of the airline destinations request.
 */
const executeFunction = async ({ airlineCode, max = 2 }) => {
  const baseUrl = 'https://test.api.amadeus.com';
  const token = await getAccessToken();
  try {
    // Construct the URL with query parameters
    const url = new URL(`${baseUrl}/v1/airline/destinations`);
    url.searchParams.append('airlineCode', airlineCode);
    url.searchParams.append('max', max.toString());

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
    console.error('Error retrieving airline destinations:', error);
    return {
      error: `An error occurred while retrieving airline destinations: ${error instanceof Error ? error.message : JSON.stringify(error)}`
    };
  }
};

/**
 * Tool configuration for retrieving airline destinations from the Amadeus API.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'get_airline_destinations',
      description: 'Retrieve destinations served by a given airline.',
      parameters: {
        type: 'object',
        properties: {
          airlineCode: {
            type: 'string',
            description: 'The IATA code of the airline.'
          },
          max: {
            type: 'integer',
            description: 'The maximum number of destinations to return.'
          }
        },
        required: ['airlineCode']
      }
    }
  }
};

export { apiTool };