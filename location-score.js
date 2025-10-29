import { getAccessToken } from '../../../lib/auth.js';

/**
 * Function to get the location score for a given latitude and longitude using the Amadeus Location Score API.
 *
 * @param {Object} args - Arguments for the location score request.
 * @param {number} args.latitude - The latitude of the location.
 * @param {number} args.longitude - The longitude of the location.
 * @returns {Promise<Object>} - The location score data for the specified coordinates.
 */
const executeFunction = async ({ latitude, longitude }) => {
  const baseUrl = 'https://test.api.amadeus.com';
  const token = await getAccessToken();
  try {
    // Construct the URL with query parameters
    const url = new URL(`${baseUrl}/v1/location/analytics/category-rated-areas`);
    url.searchParams.append('latitude', latitude);
    url.searchParams.append('longitude', longitude);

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
    console.error('Error fetching location score:', error);
    return {
      error: `An error occurred while fetching location score: ${error instanceof Error ? error.message : JSON.stringify(error)}`
    };
  }
};

/**
 * Tool configuration for fetching location scores using the Amadeus API.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'get_location_score',
      description: 'Get the location score for a specified latitude and longitude.',
      parameters: {
        type: 'object',
        properties: {
          latitude: {
            type: 'number',
            description: 'The latitude of the location.'
          },
          longitude: {
            type: 'number',
            description: 'The longitude of the location.'
          }
        },
        required: ['latitude', 'longitude']
      }
    }
  }
};

export { apiTool };