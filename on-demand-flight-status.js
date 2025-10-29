import { getAccessToken } from '../../../lib/auth.js';

/**
 * Function to get the on-demand flight status from the Amadeus API.
 *
 * @param {Object} args - Arguments for the flight status request.
 * @param {string} args.carrierCode - The airline carrier code.
 * @param {string} args.flightNumber - The flight number.
 * @param {string} args.scheduledDepartureDate - The scheduled departure date in YYYY-MM-DD format.
 * @returns {Promise<Object>} - The result of the flight status request.
 */
const executeFunction = async ({ carrierCode, flightNumber, scheduledDepartureDate }) => {
  const baseUrl = 'https://test.api.amadeus.com';
  const token = await getAccessToken();
  try {
    // Construct the URL with query parameters
    const url = new URL(`${baseUrl}/v2/schedule/flights`);
    url.searchParams.append('carrierCode', carrierCode);
    url.searchParams.append('flightNumber', flightNumber);
    url.searchParams.append('scheduledDepartureDate', scheduledDepartureDate);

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
    console.error('Error fetching flight status:', error);
    return {
      error: `An error occurred while fetching flight status: ${error instanceof Error ? error.message : JSON.stringify(error)}`
    };
  }
};

/**
 * Tool configuration for getting on-demand flight status from the Amadeus API.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'get_flight_status',
      description: 'Get the on-demand flight status from the Amadeus API.',
      parameters: {
        type: 'object',
        properties: {
          carrierCode: {
            type: 'string',
            description: 'The airline carrier code.'
          },
          flightNumber: {
            type: 'string',
            description: 'The flight number.'
          },
          scheduledDepartureDate: {
            type: 'string',
            description: 'The scheduled departure date in YYYY-MM-DD format.'
          }
        },
        required: ['carrierCode', 'flightNumber', 'scheduledDepartureDate']
      }
    }
  }
};

export { apiTool };