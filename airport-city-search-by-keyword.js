import { getAccessToken } from '../../../lib/auth.js';

/**
 * Function to search for airports and cities by keyword using the Amadeus API.
 *
 * @param {Object} args - Arguments for the search.
 * @param {string} args.keyword - The keyword to search for in city or airport names.
 * @param {string} [args.subType="CITY,AIRPORT"] - The types of locations to search for (CITY, AIRPORT).
 * @param {string} [args.countryCode] - The country code to filter the search results.
 * @returns {Promise<Object>} - The result of the airport and city search.
 */
const executeFunction = async ({ keyword, subType = 'CITY,AIRPORT', countryCode }) => {
  const baseUrl = 'https://test.api.amadeus.com';
  const token = await getAccessToken();
  try {
    // Construct the URL with query parameters
    const url = new URL(`${baseUrl}/v1/reference-data/locations`);
    url.searchParams.append('subType', subType);
    url.searchParams.append('keyword', keyword);
    if (countryCode) {
      url.searchParams.append('countryCode', countryCode);
    }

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
    console.error('Error searching for airports and cities:', error);
    return {
      error: `An error occurred while searching for airports and cities: ${error instanceof Error ? error.message : JSON.stringify(error)}`
    };
  }
};

/**
 * Tool configuration for searching airports and cities using the Amadeus API.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'search_airports_cities',
      description: 'Search for airports and cities by keyword using the Amadeus API.',
      parameters: {
        type: 'object',
        properties: {
          keyword: {
            type: 'string',
            description: 'The keyword to search for in city or airport names.'
          },
          subType: {
            type: 'string',
            description: 'The types of locations to search for (CITY, AIRPORT).'
          },
          countryCode: {
            type: 'string',
            description: 'The country code to filter the search results.'
          }
        },
        required: ['keyword']
      }
    }
  }
};

export { apiTool };