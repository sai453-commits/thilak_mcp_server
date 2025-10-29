import { getAccessToken } from '../../../lib/auth.js';

/**
 * Function to retrieve a Tour or Activity by its Id from the Amadeus API.
 *
 * @param {Object} args - Arguments for the request.
 * @param {string} args.id - The Id of the Tour or Activity to retrieve.
 * @returns {Promise<Object>} - The result of the API request.
 */
const executeFunction = async ({ id }) => {
  const baseUrl = 'https://test.api.amadeus.com';
  const token = await getAccessToken();
  try {
    // Construct the URL for the request
    const url = `${baseUrl}/v1/shopping/activities/${id}`;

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
    console.error('Error retrieving activity by Id:', error);
    return {
      error: `An error occurred while retrieving the activity: ${error instanceof Error ? error.message : JSON.stringify(error)}`
    };
  }
};

/**
 * Tool configuration for retrieving a Tour or Activity by Id from the Amadeus API.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'get_activity_by_id',
      description: 'Retrieve a Tour or Activity by its Id from the Amadeus API.',
      parameters: {
        type: 'object',
        properties: {
          id: {
            type: 'string',
            description: 'The Id of the Tour or Activity to retrieve.'
          }
        },
        required: ['id']
      }
    }
  }
};

export { apiTool };