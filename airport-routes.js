import { getAccessToken } from '../../../lib/auth.js';

/**
 * Function to get direct destinations served by a given airport using the Amadeus API.
 *
 * @param {Object} args - Arguments for the request.
 * @param {string} args.departureAirportCode - The IATA code of the departure airport.
 * @param {number} [args.max=2] - The maximum number of destinations to return.
 * @returns {Promise<Object>} - The result of the airport routes request.
 */
const executeFunction = async ({ departureAirportCode, max = 2 }) => {
  const baseUrl = 'https://test.api.amadeus.com';
  const token = await getAccessToken();
  try {
    // Construct the URL with query parameters
    const url = new URL(`${baseUrl}/v1/airport/direct-destinations`);
    url.searchParams.append('departureAirportCode', departureAirportCode);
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
    console.error('Error fetching airport routes:', error);
    return {
      error: `An error occurred while fetching airport routes: ${error instanceof Error ? error.message : JSON.stringify(error)}`
    };
  }
};

/**
 * Tool configuration for fetching airport routes using the Amadeus API.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'get_airport_routes',
      description: 'Fetch direct destinations served by a given airport.',
      parameters: {
        type: 'object',
        properties: {
          departureAirportCode: {
            type: 'string',
            description: 'The IATA code of the departure airport.'
          },
          max: {
            type: 'integer',
            description: 'The maximum number of destinations to return.'
          }
        },
        required: ['departureAirportCode']
      }
    }
  }
};

export { apiTool };