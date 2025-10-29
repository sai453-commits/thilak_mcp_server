import { getAccessToken } from '../../../lib/auth.js';

/**
 * Function to delete a flight order in the Amadeus API.
 *
 * @param {string} flightOrderId - The ID of the flight order to be deleted.
 * @returns {Promise<Object>} - The result of the delete operation.
 */
const executeFunction = async (flightOrderId) => {
  const baseUrl = 'https://test.api.amadeus.com';
  const token = await getAccessToken();
  try {
    // Construct the URL for the flight order deletion
    const url = `${baseUrl}/v1/booking/flight-orders/${encodeURIComponent(flightOrderId)}`;

    // Set up headers for the request
    const headers = {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    };

    // Perform the fetch request
    const response = await fetch(url, {
      method: 'DELETE',
      headers
    });

    // Check if the response was successful
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(JSON.stringify(errorData));
    }

    // Return the response data
    return {};
  } catch (error) {
    console.error('Error deleting flight order:', error);
    return {
      error: `An error occurred while deleting the flight order: ${error instanceof Error ? error.message : JSON.stringify(error)}`
    };
  }
};

/**
 * Tool configuration for deleting a flight order in the Amadeus API.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'delete_flight_order',
      description: 'Delete a flight order in the Amadeus API.',
      parameters: {
        type: 'object',
        properties: {
          flightOrderId: {
            type: 'string',
            description: 'The ID of the flight order to be deleted.'
          }
        },
        required: ['flightOrderId']
      }
    }
  }
};

export { apiTool };