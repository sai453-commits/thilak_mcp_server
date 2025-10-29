import { getAccessToken } from '../../../lib/auth.js';

/**
 * Function to search for flight availabilities using the Amadeus API.
 *
 * @param {Object} args - Arguments for the flight availability search.
 * @param {Array} args.originDestinations - An array of origin-destination pairs.
 * @param {Array} args.travelers - An array of travelers.
 * @param {Array} args.sources - An array of sources for the flight search.
 * @returns {Promise<Object>} - The result of the flight availability search.
 */
const executeFunction = async ({ originDestinations, travelers, sources }) => {
  const url = 'https://test.api.amadeus.com/v1/shopping/availability/flight-availabilities';
  const token = await getAccessToken();
  const headers = {
    'Content-Type': 'application/json',
    'X-HTTP-Method-Override': 'GET',
    'Authorization': `Bearer ${token}`
  };

  const body = JSON.stringify({
    originDestinations,
    travelers,
    sources
  });

  try {
    // Perform the fetch request
    const response = await fetch(url, {
      method: 'POST',
      headers,
      body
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
    console.error('Error searching for flight availabilities:', error);
    return {
      error: `An error occurred while searching for flight availabilities: ${error instanceof Error ? error.message : JSON.stringify(error)}`
    };
  }
};

/**
 * Tool configuration for searching flight availabilities using the Amadeus API.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'search_flight_availabilities',
      description: 'Search for flight availabilities using the Amadeus API.',
      parameters: {
        type: 'object',
        properties: {
          originDestinations: {
            type: 'array',
            description: 'An array of origin-destination pairs.'
          },
          travelers: {
            type: 'array',
            description: 'An array of travelers.'
          },
          sources: {
            type: 'array',
            description: 'An array of sources for the flight search.'
          }
        },
        required: ['originDestinations', 'travelers', 'sources']
      }
    }
  }
};

export { apiTool };