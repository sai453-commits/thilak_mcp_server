import { getAccessToken } from '../../../lib/auth.js';

/**
 * Function to retrieve the busiest traveling period for a given city using the Amadeus API.
 *
 * @param {Object} args - Arguments for the API request.
 * @param {string} args.cityCode - The city code for which to retrieve the busiest traveling period.
 * @param {string} args.period - The year for which to retrieve the data.
 * @param {string} args.direction - The direction of travel (e.g., ARRIVING or DEPARTING).
 * @returns {Promise<Object>} - The result of the API request containing the busiest traveling period data.
 */
const executeFunction = async ({ cityCode, period, direction }) => {
  const baseUrl = 'https://test.api.amadeus.com';
  const token = await getAccessToken();
  
  try {
    // Construct the URL with query parameters
    const url = new URL(`${baseUrl}/v1/travel/analytics/air-traffic/busiest-period`);
    url.searchParams.append('cityCode', cityCode);
    url.searchParams.append('period', period);
    url.searchParams.append('direction', direction);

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
    console.error('Error retrieving busiest traveling period:', error);
    return {
      error: `An error occurred while retrieving the busiest traveling period: ${error instanceof Error ? error.message : JSON.stringify(error)}`
    };
  }
};

/**
 * Tool configuration for retrieving the busiest traveling period using the Amadeus API.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'get_busiest_traveling_period',
      description: 'Retrieve the busiest traveling period for a given city.',
      parameters: {
        type: 'object',
        properties: {
          cityCode: {
            type: 'string',
            description: 'The city code for which to retrieve the busiest traveling period.'
          },
          period: {
            type: 'string',
            description: 'The year for which to retrieve the data.'
          },
          direction: {
            type: 'string',
            enum: ['ARRIVING', 'DEPARTING'],
            description: 'The direction of travel.'
          }
        },
        required: ['cityCode', 'period', 'direction']
      }
    }
  }
};

export { apiTool };