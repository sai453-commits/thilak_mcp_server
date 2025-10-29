import { getAccessToken } from '../../../lib/auth.js';

/**
 * Function to retrieve the seat map for flights using the Amadeus API.
 *
 * @param {Object} args - Arguments for the seat map request.
 * @param {Object} args.data - The flight offer data to retrieve the seat map for.
 * @returns {Promise<Object>} - The response from the Amadeus API containing the seat map information.
 */
const executeFunction = async ({ data }) => {
  const baseUrl = 'https://test.api.amadeus.com';
  const token = await getAccessToken();
  try {
    // Set up headers for the request
    const headers = {
      'Content-Type': 'application/json',
      'X-HTTP-Method-Override': 'GET',
      'Authorization': `Bearer ${token}`
    };

    // Perform the fetch request
    const response = await fetch(`${baseUrl}/v1/shopping/seatmaps`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ data })
    });

    // Check if the response was successful
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(JSON.stringify(errorData));
    }

    // Parse and return the response data
    const responseData = await response.json();
    return responseData;
  } catch (error) {
    console.error('Error retrieving seat map:', error);
    return {
      error: `An error occurred while retrieving the seat map: ${error instanceof Error ? error.message : JSON.stringify(error)}`
    };
  }
};

/**
 * Tool configuration for retrieving seat maps using the Amadeus API.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'retrieve_seatmap',
      description: 'Retrieve the seat map for flights using the Amadeus API.',
      parameters: {
        type: 'object',
        properties: {
          data: {
            type: 'object',
            description: 'The flight offer data to retrieve the seat map for.'
          }
        },
        required: ['data']
      }
    }
  }
};

export { apiTool };