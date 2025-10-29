import { getAccessToken } from '../../../lib/auth.js';

/**
 * Function to get travel restrictions data for a specific country.
 *
 * @param {Object} args - Arguments for the travel restrictions request.
 * @param {string} args.countryCode - The country code following ISO 3166 Alpha-2 code.
 * @returns {Promise<Object>} - The result of the travel restrictions request.
 */
const executeFunction = async ({ countryCode }) => {
  const baseUrl = 'https://test.api.amadeus.com';
  const token = await getAccessToken();
  try {
    // Construct the URL with query parameters
    const url = new URL(`${baseUrl}/v1/duty-of-care/diseases/covid19-area-report`);
    url.searchParams.append('countryCode', countryCode);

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
    console.error('Error fetching travel restrictions:', error);
    return {
      error: `An error occurred while fetching travel restrictions: ${error instanceof Error ? error.message : JSON.stringify(error)}`
    };
  }
};

/**
 * Tool configuration for fetching travel restrictions data.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'get_travel_restrictions',
      description: 'Fetch travel restrictions data for a specific country.',
      parameters: {
        type: 'object',
        properties: {
          countryCode: {
            type: 'string',
            description: 'The country code following ISO 3166 Alpha-2 code.'
          }
        },
        required: ['countryCode']
      }
    }
  }
};

export { apiTool };