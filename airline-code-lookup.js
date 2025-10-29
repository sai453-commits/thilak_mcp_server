import { getAccessToken } from '../../../lib/auth.js';

/**
 * Function to look up airline codes and names using the Amadeus API.
 *
 * @param {Object} args - Arguments for the airline lookup.
 * @param {string} args.airlineCodes - Comma-separated list of airline codes to look up.
 * @returns {Promise<Object>} - The result of the airline code lookup.
 */
const executeFunction = async ({ airlineCodes }) => {
  const baseUrl = 'https://test.api.amadeus.com';
  const token = await getAccessToken();
  try {
    // Construct the URL with query parameters
    const url = new URL(`${baseUrl}/v1/reference-data/airlines`);
    url.searchParams.append('airlineCodes', airlineCodes);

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
    console.error('Error looking up airline codes:', error);
    return {
      error: `An error occurred while looking up airline codes: ${error instanceof Error ? error.message : JSON.stringify(error)}`
    };
  }
};

/**
 * Tool configuration for looking up airline codes using the Amadeus API.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'airline_code_lookup',
      description: 'Look up airline codes and names using the Amadeus API.',
      parameters: {
        type: 'object',
        properties: {
          airlineCodes: {
            type: 'string',
            description: 'Comma-separated list of airline codes to look up.'
          }
        },
        required: ['airlineCodes']
      }
    }
  }
};

export { apiTool };