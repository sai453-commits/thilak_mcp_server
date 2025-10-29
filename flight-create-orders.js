import { getAccessToken } from '../../../lib/auth.js';

/**
 * Function to create flight orders using the Amadeus API.
 *
 * @param {Object} orderData - The data for creating a flight order.
 * @returns {Promise<Object>} - The response from the Amadeus API after creating the flight order.
 */
const executeFunction = async (orderData) => {
  const baseUrl = 'https://test.api.amadeus.com';
  const token = await getAccessToken();
  const url = `${baseUrl}/v1/booking/flight-orders`;

  try {
    // Set up headers for the request
    const headers = {
      'Content-Type': 'application/json',
    };

    // If a token is provided, add it to the Authorization header
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    // Perform the fetch request
    const response = await fetch(url, {
      method: 'POST',
      headers,
      body: JSON.stringify(orderData),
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
    console.error('Error creating flight order:', error);
    return {
      error: `An error occurred while creating the flight order: ${error instanceof Error ? error.message : JSON.stringify(error)}`
    };
  }
};

/**
 * Tool configuration for creating flight orders using the Amadeus API.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'create_flight_order',
      description: 'Create a flight order using the Amadeus API.',
      parameters: {
        type: 'object',
        properties: {
          orderData: {
            type: 'object',
            description: 'The data for creating a flight order.'
          }
        },
        required: ['orderData']
      }
    }
  }
};

export { apiTool };