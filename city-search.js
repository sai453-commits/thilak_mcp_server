import { getAccessToken } from '../../../lib/auth.js';

/**
 * Function to search for cities using the Amadeus API.
 *
 * @param {Object} args - Arguments for the city search.
 * @param {string} args.countryCode - The country code for the search.
 * @param {string} args.keyword - The keyword for the city search.
 * @param {number} [args.max=10] - The maximum number of results to return.
 * @param {string} [args.include="AIRPORTS"] - Additional information to include in the results.
 * @returns {Promise<Object>} - The result of the city search.
 */
const executeFunction = async ({ countryCode, keyword, max = 10, include = "AIRPORTS" }) => {
  const baseUrl = 'https://test.api.amadeus.com';
  const token = await getAccessToken();
  try {
    // Construct the URL with query parameters
    const url = new URL(`${baseUrl}/v1/reference-data/locations/cities`);
    url.searchParams.append('countryCode', countryCode);
    url.searchParams.append('keyword', keyword);
    url.searchParams.append('max', max.toString());
    url.searchParams.append('include', include);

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
    console.error('Error searching for cities:', error);
    return {
      error: `An error occurred while searching for cities: ${error instanceof Error ? error.message : JSON.stringify(error)}`
    };
  }
};

/**
 * Tool configuration for searching cities using the Amadeus API.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'city_search',
      description: 'Search for cities using the Amadeus API.',
      parameters: {
        type: 'object',
        properties: {
          countryCode: {
            type: 'string',
            description: 'The country code for the search.'
          },
          keyword: {
            type: 'string',
            description: 'The keyword for the city search.'
          },
          max: {
            type: 'integer',
            description: 'The maximum number of results to return.'
          },
          include: {
            type: 'string',
            description: 'Additional information to include in the results.'
          }
        },
        required: ['countryCode', 'keyword']
      }
    }
  }
};

export { apiTool };