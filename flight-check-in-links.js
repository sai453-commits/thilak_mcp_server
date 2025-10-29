import { getAccessToken } from '../../../lib/auth.js';

/**
 * Function to get flight check-in links from Amadeus API.
 *
 * @param {Object} args - Arguments for the check-in links request.
 * @param {string} args.airlineCode - The airline code for which to retrieve the check-in link.
 * @returns {Promise<Object>} - The result of the check-in links request.
 */
const executeFunction = async ({ airlineCode }) => {
  const baseUrl = 'https://test.api.amadeus.com';
  const token = await getAccessToken();
  try {
    // Construct the URL with query parameters
    const url = new URL(`${baseUrl}/v2/reference-data/urls/checkin-links`);
    url.searchParams.append('airlineCode', airlineCode);

    // Set up headers for the request
    const headers = {
      'User-Agent': 'Codeman'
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
    console.error('Error fetching flight check-in links:', error);
    return {
      error: `An error occurred while fetching flight check-in links: ${error instanceof Error ? error.message : JSON.stringify(error)}`
    };
  }
};

/**
 * Tool configuration for fetching flight check-in links from Amadeus API.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'get_flight_checkin_links',
      description: 'Fetch flight check-in links from Amadeus API.',
      parameters: {
        type: 'object',
        properties: {
          airlineCode: {
            type: 'string',
            description: 'The airline code for which to retrieve the check-in link.'
          }
        },
        required: ['airlineCode']
      }
    }
  }
};

export { apiTool };