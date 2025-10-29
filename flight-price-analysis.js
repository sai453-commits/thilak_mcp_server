import { getAccessToken } from '../../../lib/auth.js';

/**
 * Function to perform flight price analysis using the Amadeus API.
 *
 * @param {Object} args - Arguments for the flight price analysis.
 * @param {string} args.originIataCode - The IATA code of the origin airport.
 * @param {string} args.destinationIataCode - The IATA code of the destination airport.
 * @param {string} args.departureDate - The departure date in YYYY-MM-DD format.
 * @param {string} args.currencyCode - The currency code for the prices.
 * @param {boolean} [args.oneWay=false] - Indicates if the flight is one-way.
 * @returns {Promise<Object>} - The result of the flight price analysis.
 */
const executeFunction = async ({ originIataCode, destinationIataCode, departureDate, currencyCode, oneWay = false }) => {
  const baseUrl = 'https://test.api.amadeus.com';
  const token = await getAccessToken();
  try {
    // Construct the URL with query parameters
    const url = new URL(`${baseUrl}/v1/analytics/itinerary-price-metrics`);
    url.searchParams.append('originIataCode', originIataCode);
    url.searchParams.append('destinationIataCode', destinationIataCode);
    url.searchParams.append('departureDate', departureDate);
    url.searchParams.append('currencyCode', currencyCode);
    url.searchParams.append('oneWay', oneWay.toString());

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
    console.error('Error performing flight price analysis:', error);
    return {
      error: `An error occurred while performing flight price analysis: ${error instanceof Error ? error.message : JSON.stringify(error)}`
    };
  }
};

/**
 * Tool configuration for flight price analysis using the Amadeus API.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'flight_price_analysis',
      description: 'Perform flight price analysis using the Amadeus API.',
      parameters: {
        type: 'object',
        properties: {
          originIataCode: {
            type: 'string',
            description: 'The IATA code of the origin airport.'
          },
          destinationIataCode: {
            type: 'string',
            description: 'The IATA code of the destination airport.'
          },
          departureDate: {
            type: 'string',
            description: 'The departure date in YYYY-MM-DD format.'
          },
          currencyCode: {
            type: 'string',
            description: 'The currency code for the prices.'
          },
          oneWay: {
            type: 'boolean',
            description: 'Indicates if the flight is one-way.'
          }
        },
        required: ['originIataCode', 'destinationIataCode', 'departureDate', 'currencyCode']
      }
    }
  }
};

export { apiTool };