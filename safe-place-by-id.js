import { getAccessToken } from '../../../lib/auth.js';

/**
 * Function to retrieve safety information by ID from the Amadeus API.
 *
 * @param {Object} args - Arguments for the safety information retrieval.
 * @param {string} args.id - The ID of the safety-rated location to retrieve information for.
 * @returns {Promise<Object>} - The result of the safety information retrieval.
 */
const executeFunction = async ({ id }) => {
  const baseUrl = 'https://test.api.amadeus.com';
  const token = await getAccessToken();
  try {
    // Construct the URL for the request
    const url = `${baseUrl}/v1/safety/safety-rated-locations/${id}`;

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
    console.error('Error retrieving safety information:', error);
    return {
      error: `An error occurred while retrieving safety information: ${error instanceof Error ? error.message : JSON.stringify(error)}`
    };
  }
};

/**
 * Tool configuration for retrieving safety information by ID from the Amadeus API.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'get_safety_info_by_id',
      description: 'Retrieve safety information by ID from the Amadeus API.',
      parameters: {
        type: 'object',
        properties: {
          id: {
            type: 'string',
            description: 'The ID of the safety-rated location to retrieve information for.'
          }
        },
        required: ['id']
      }
    }
  }
};

export { apiTool };