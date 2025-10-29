import { getAccessToken } from '../../../lib/auth.js';

/**
 * Function to get travel recommendations from Amadeus API.
 *
 * @param {Object} args - Arguments for the travel recommendations.
 * @param {string} args.cityCodes - The city codes for which to get recommendations.
 * @param {string} args.travelerCountryCode - The country code of the traveler.
 * @returns {Promise<Object>} - The result of the travel recommendations request.
 */
const executeFunction = async ({ cityCodes, travelerCountryCode }) => {
  const baseUrl = 'https://test.api.amadeus.com';
  const token = await getAccessToken();
  try {
    // Construct the URL with query parameters
    const url = new URL(`${baseUrl}/v1/reference-data/recommended-locations`);
    url.searchParams.append('cityCodes', cityCodes);
    url.searchParams.append('travelerCountryCode', travelerCountryCode);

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
    console.error('Error fetching travel recommendations:', error);
    return {
      error: `An error occurred while fetching travel recommendations: ${error instanceof Error ? error.message : JSON.stringify(error)}`
    };
  }
};

/**
 * Tool configuration for fetching travel recommendations from Amadeus API.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'get_travel_recommendations',
      description: 'Fetch travel recommendations based on city codes and traveler country code.',
      parameters: {
        type: 'object',
        properties: {
          cityCodes: {
            type: 'string',
            description: 'The city codes for which to get recommendations.'
          },
          travelerCountryCode: {
            type: 'string',
            description: 'The country code of the traveler.'
          }
        },
        required: ['cityCodes', 'travelerCountryCode']
      }
    }
  }
};

export { apiTool };