import { getAccessToken } from '../../../lib/auth.js';

/**
 * Function to search for the cheapest flight dates between two locations.
 *
 * @param {Object} args - Arguments for the flight date search.
 * @param {string} args.origin - The IATA code of the origin airport.
 * @param {string} args.destination - The IATA code of the destination airport.
 * @param {string} args.departureDate - The date of departure in YYYY-MM-DD format.
 * @returns {Promise<Object>} - The result of the flight date search.
 */
const executeFunction = async ({ origin, destination, departureDate }) => {
  const baseUrl = 'https://test.api.amadeus.com';
  const token = await getAccessToken();
  try {
    // Construct the URL with query parameters
    const url = new URL(`${baseUrl}/v1/shopping/flight-dates`);
    url.searchParams.append('origin', origin);
    url.searchParams.append('destination', destination);
    url.searchParams.append('departureDate', departureDate);

    // Set up headers for the request
    const headers = {
      'Accept': 'application/vnd.amadeus+json'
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
    console.error('Error searching for flight dates:', error);
    return {
      error: `An error occurred while searching for flight dates: ${error instanceof Error ? error.message : JSON.stringify(error)}`
    };
  }
};

/**
 * Tool configuration for searching for the cheapest flight dates.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'flight_cheapest_date_search',
      description: 'Search for the cheapest flight dates between two locations.',
      parameters: {
        type: 'object',
        properties: {
          origin: {
            type: 'string',
            description: 'The IATA code of the origin airport.'
          },
          destination: {
            type: 'string',
            description: 'The IATA code of the destination airport.'
          },
          departureDate: {
            type: 'string',
            description: 'The date of departure in YYYY-MM-DD format.'
          }
        },
        required: ['origin', 'destination', 'departureDate']
      }
    }
  }
};

export { apiTool };