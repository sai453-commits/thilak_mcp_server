import { getAccessToken } from '../../../lib/auth.js';

/**
 * Function to parse trip details from booking confirmations using Amadeus API.
 *
 * @param {Object} args - Arguments for the trip parsing.
 * @param {string} args.payload - The base64 encoded booking confirmation email content.
 * @param {Object} args.metadata - Metadata for the parsing request.
 * @param {string} args.metadata.documentType - The type of document (e.g., PDF).
 * @param {string} args.metadata.name - The name of the document.
 * @param {string} args.metadata.encoding - The encoding type (e.g., BASE_64).
 * @returns {Promise<Object>} - The result of the trip parsing request.
 */
const executeFunction = async ({ payload, metadata }) => {
  const baseUrl = 'https://test.api.amadeus.com/v3/travel/trip-parser';
  const token = await getAccessToken();
  try {
    // Construct the request body
    const body = JSON.stringify({
      payload,
      metadata
    });

    // Set up headers for the request
    const headers = {
      'Content-Type': 'application/json'
    };

    // If a token is provided, add it to the Authorization header
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    // Perform the fetch request
    const response = await fetch(baseUrl, {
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
    console.error('Error parsing trip details:', error);
    return {
      error: `An error occurred while parsing trip details: ${error instanceof Error ? error.message : JSON.stringify(error)}`
    };
  }
};

/**
 * Tool configuration for parsing trip details using Amadeus API.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'trip_parser',
      description: 'Parse trip details from booking confirmations.',
      parameters: {
        type: 'object',
        properties: {
          payload: {
            type: 'string',
            description: 'The base64 encoded booking confirmation email content.'
          },
          metadata: {
            type: 'object',
            properties: {
              documentType: {
                type: 'string',
                description: 'The type of document (e.g., PDF).'
              },
              name: {
                type: 'string',
                description: 'The name of the document.'
              },
              encoding: {
                type: 'string',
                description: 'The encoding type (e.g., BASE_64).'
              }
            },
            required: ['documentType', 'name', 'encoding']
          }
        },
        required: ['payload', 'metadata']
      }
    }
  }
};

export { apiTool };