import { getAccessToken } from '../../../lib/auth.js';

/**
 * Function to retrieve a Point of Interest by its ID from the Amadeus API.
 *
 * @param {Object} args - Arguments for the request.
 * @param {string} args.id - The ID of the Point of Interest to retrieve.
 * @returns {Promise<Object>} - The response data containing the Point of Interest details.
 */
const executeFunction = async ({ id }) => {
  const baseUrl = 'https://test.api.amadeus.com';
  const token = await getAccessToken();
  try {
    // Construct the URL for the request
    const url = `${baseUrl}/v1/reference-data/locations/pois/${id}`;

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
    console.error('Error retrieving Point of Interest:', error);
    return {
      error: `An error occurred while retrieving the Point of Interest: ${error instanceof Error ? error.message : JSON.stringify(error)}`
    };
  }
};

/**
 * Tool configuration for retrieving a Point of Interest by ID from the Amadeus API.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'get_point_of_interest',
      description: 'Retrieve a Point of Interest by its ID from the Amadeus API.',
      parameters: {
        type: 'object',
        properties: {
          id: {
            type: 'string',
            description: 'The ID of the Point of Interest to retrieve.'
          }
        },
        required: ['id']
      }
    }
  }
};

export { apiTool };