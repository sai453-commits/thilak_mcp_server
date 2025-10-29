import { getAccessToken } from '../../../lib/auth.js';

/**
 * Function to get the on-time performance of flights from a given airport.
 *
 * @param {Object} args - Arguments for the on-time performance request.
 * @param {string} args.airportCode - The IATA code of the airport (e.g., 'JFK').
 * @param {string} args.date - The date for which to retrieve on-time performance (format: YYYY-MM-DD).
 * @returns {Promise<Object>} - The result of the on-time performance request.
 */
const executeFunction = async ({ airportCode, date }) => {
  const baseUrl = 'https://test.api.amadeus.com';
  const token = await getAccessToken();
  try {
    // Construct the URL with query parameters
    const url = new URL(`${baseUrl}/v1/airport/predictions/on-time`);
    url.searchParams.append('airportCode', airportCode);
    url.searchParams.append('date', date);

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
    console.error('Error fetching on-time performance:', error);
    return {
      error: `An error occurred while fetching on-time performance: ${error instanceof Error ? error.message : JSON.stringify(error)}`
    };
  }
};

/**
 * Tool configuration for getting on-time performance of flights from an airport.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'get_airport_on_time_performance',
      description: 'Get the on-time performance of flights from a given airport.',
      parameters: {
        type: 'object',
        properties: {
          airportCode: {
            type: 'string',
            description: 'The IATA code of the airport (e.g., "JFK").'
          },
          date: {
            type: 'string',
            description: 'The date for which to retrieve on-time performance (format: YYYY-MM-DD).'
          }
        },
        required: ['airportCode', 'date']
      }
    }
  }
};

export { apiTool };