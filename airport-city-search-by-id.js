import { getAccessToken } from '../../../lib/auth.js';

/**
 * Function to search for airport and city information by ID using the Amadeus API.
 *
 * @param {Object} args - Arguments for the search.
 * @param {string} args.id - The ID of the airport or city to search for.
 * @returns {Promise<Object>} - The result of the airport and city search.
 */
const executeFunction = async ({ id }) => {
  const baseUrl = 'https://test.api.amadeus.com';
  const token = await getAccessToken();
  try {
    // Construct the URL for the request
    const url = `${baseUrl}/v1/reference-data/locations/${id}`;

    // Set up headers for the request
    const headers = {
      'Authorization': `Bearer ${token}`
    };

    // Perform the fetch request
    const response = await fetch(url, {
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
    console.error('Error searching for airport or city:', error);
    return {
      error: `An error occurred while searching for airport or city: ${error instanceof Error ? error.message : JSON.stringify(error)}`
    };
  }
};

/**
 * Tool configuration for searching airport and city information by ID using the Amadeus API.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'search_airport_city_by_id',
      description: 'Search for airport or city information by ID using the Amadeus API.',
      parameters: {
        type: 'object',
        properties: {
          id: {
            type: 'string',
            description: 'The ID of the airport or city to search for.'
          }
        },
        required: ['id']
      }
    }
  }
};

export { apiTool };