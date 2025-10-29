import { getAccessToken } from '../../../lib/auth.js';

/**
 * Function to get the most traveled flight destinations from a given origin city.
 *
 * @param {Object} args - Arguments for the request.
 * @param {string} args.originCityCode - The IATA code of the origin city.
 * @param {string} args.period - The period for which to retrieve the data (format: YYYY-MM).
 * @param {string} [args.sort="analytics.travelers.score"] - The field to sort the results by.
 * @param {number} [args.max=10] - The maximum number of results to return.
 * @returns {Promise<Object>} - The result of the API call containing the most traveled destinations.
 */
const executeFunction = async ({ originCityCode, period, sort = 'analytics.travelers.score', max = 10 }) => {
  const baseUrl = 'https://test.api.amadeus.com';
  const token = await getAccessToken();
  try {
    // Construct the URL with query parameters
    const url = new URL(`${baseUrl}/v1/travel/analytics/air-traffic/traveled`);
    url.searchParams.append('originCityCode', originCityCode);
    url.searchParams.append('period', period);
    url.searchParams.append('sort', sort);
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
    console.error('Error fetching most traveled destinations:', error);
    return {
      error: `An error occurred while fetching most traveled destinations: ${error instanceof Error ? error.message : JSON.stringify(error)}`
    };
  }
};

/**
 * Tool configuration for fetching the most traveled flight destinations.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'get_most_traveled_destinations',
      description: 'Fetch the most traveled flight destinations from a given origin city.',
      parameters: {
        type: 'object',
        properties: {
          originCityCode: {
            type: 'string',
            description: 'The IATA code of the origin city.'
          },
          period: {
            type: 'string',
            description: 'The period for which to retrieve the data (format: YYYY-MM).'
          },
          sort: {
            type: 'string',
            description: 'The field to sort the results by.'
          },
          max: {
            type: 'integer',
            description: 'The maximum number of results to return.'
          }
        },
        required: ['originCityCode', 'period']
      }
    }
  }
};

export { apiTool };