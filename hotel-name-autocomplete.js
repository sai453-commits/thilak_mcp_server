import { getAccessToken } from '../../../lib/auth.js';

/**
 * Function to autocomplete hotel names using the Amadeus API.
 *
 * @param {Object} args - Arguments for the autocomplete search.
 * @param {string} args.keyword - The keyword to search for hotel names.
 * @param {string} [args.subType="HOTEL_LEISURE"] - The subtype of hotels to filter the results.
 * @returns {Promise<Object>} - The result of the hotel name autocomplete search.
 */
const executeFunction = async ({ keyword, subType = 'HOTEL_LEISURE' }) => {
  const baseUrl = 'https://test.api.amadeus.com';
  const token = await getAccessToken();
  try {
    // Construct the URL with query parameters
    const url = new URL(`${baseUrl}/v1/reference-data/locations/hotel`);
    url.searchParams.append('keyword', keyword);
    url.searchParams.append('subType', subType);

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
    console.error('Error autocompleting hotel names:', error);
    return {
      error: `An error occurred while autocompleting hotel names: ${error instanceof Error ? error.message : JSON.stringify(error)}`
    };
  }
};

/**
 * Tool configuration for hotel name autocomplete using the Amadeus API.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'autocomplete_hotel_names',
      description: 'Autocomplete hotel names using the Amadeus API.',
      parameters: {
        type: 'object',
        properties: {
          keyword: {
            type: 'string',
            description: 'The keyword to search for hotel names.'
          },
          subType: {
            type: 'string',
            description: 'The subtype of hotels to filter the results.'
          }
        },
        required: ['keyword']
      }
    }
  }
};

export { apiTool };