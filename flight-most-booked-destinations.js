import { getAccessToken } from '../../../lib/auth.js';

/**
 * Function to get the most booked flight destinations from a specified origin city and period.
 *
 * @param {Object} args - Arguments for the flight destinations query.
 * @param {string} args.originCityCode - The IATA code of the origin city.
 * @param {string} args.period - The period for which to find the most booked destinations (format: YYYY-MM).
 * @returns {Promise<Object>} - The result of the flight destinations query.
 */
const executeFunction = async ({ originCityCode, period }) => {
  const baseUrl = 'https://test.api.amadeus.com';
  const token = await getAccessToken();
  try {
    // Construct the URL with query parameters
    const url = new URL(`${baseUrl}/v1/travel/analytics/air-traffic/booked`);
    url.searchParams.append('originCityCode', originCityCode);
    url.searchParams.append('period', period);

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
    console.error('Error fetching flight destinations:', error);
    return {
      error: `An error occurred while fetching flight destinations: ${error instanceof Error ? error.message : JSON.stringify(error)}`
    };
  }
};

/**
 * Tool configuration for fetching the most booked flight destinations.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'get_most_booked_destinations',
      description: 'Fetch the most booked flight destinations from a specified origin city and period.',
      parameters: {
        type: 'object',
        properties: {
          originCityCode: {
            type: 'string',
            description: 'The IATA code of the origin city.'
          },
          period: {
            type: 'string',
            description: 'The period for which to find the most booked destinations (format: YYYY-MM).'
          }
        },
        required: ['originCityCode', 'period']
      }
    }
  }
};

export { apiTool };