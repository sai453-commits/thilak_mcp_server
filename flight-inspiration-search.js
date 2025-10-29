import { getAccessToken } from '../../../lib/auth.js';

/**
 * Function to search for flight inspirations based on origin and departure date.
 *
 * @param {Object} args - Arguments for the flight inspiration search.
 * @param {string} args.origin - The origin city or airport code.
 * @param {string} args.departureDate - The departure date in YYYY-MM-DD format.
 * @returns {Promise<Object>} - The result of the flight inspiration search.
 */
const executeFunction = async ({ origin, departureDate }) => {
  const baseUrl = 'https://test.api.amadeus.com';
  const token = await getAccessToken();
  try {
    // Construct the URL with query parameters
    const url = new URL(`${baseUrl}/v1/shopping/flight-destinations`);
    url.searchParams.append('origin', origin);
    url.searchParams.append('departureDate', departureDate);

    // Set up headers for the request
    const headers = {
      'Content-Type': 'application/vnd.amadeus+json'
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
    console.error('Error searching for flight inspirations:', error);
    return {
      error: `An error occurred while searching for flight inspirations: ${error instanceof Error ? error.message : JSON.stringify(error)}`
    };
  }
};

/**
 * Tool configuration for searching flight inspirations.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'flight_inspiration_search',
      description: 'Search for flight inspirations based on origin and departure date.',
      parameters: {
        type: 'object',
        properties: {
          origin: {
            type: 'string',
            description: 'The origin city or airport code.'
          },
          departureDate: {
            type: 'string',
            description: 'The departure date in YYYY-MM-DD format.'
          }
        },
        required: ['origin', 'departureDate']
      }
    }
  }
};

export { apiTool };