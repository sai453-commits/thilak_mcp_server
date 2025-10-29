import { getAccessToken } from '../../../lib/auth.js';

/**
 * Function to find hotels by city using the Amadeus API.
 *
 * @param {Object} args - Arguments for the hotel search.
 * @param {string} args.cityCode - The destination city code (IATA code).
 * @param {number} [args.radius=5] - The maximum distance from the geographical coordinates in kilometers.
 * @param {string} [args.radiusUnit='KM'] - The unit of measurement for the radius.
 * @param {string} [args.hotelSource='ALL'] - The source of the hotels to search.
 * @returns {Promise<Object>} - The result of the hotel search.
 */
const executeFunction = async ({ cityCode, radius = 5, radiusUnit = 'KM', hotelSource = 'ALL' }) => {
  const baseUrl = 'https://test.api.amadeus.com';
  const token = await getAccessToken();
  try {
    // Construct the URL with query parameters
    const url = new URL(`${baseUrl}/v1/reference-data/locations/hotels/by-city`);
    url.searchParams.append('cityCode', cityCode);
    url.searchParams.append('radius', radius.toString());
    url.searchParams.append('radiusUnit', radiusUnit);
    url.searchParams.append('hotelSource', hotelSource);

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
    console.error('Error finding hotels by city:', error);
    return {
      error: `An error occurred while finding hotels: ${error instanceof Error ? error.message : JSON.stringify(error)}`
    };
  }
};

/**
 * Tool configuration for finding hotels by city using the Amadeus API.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'find_hotels_by_city',
      description: 'Find hotels by city using the Amadeus API.',
      parameters: {
        type: 'object',
        properties: {
          cityCode: {
            type: 'string',
            description: 'The destination city code (IATA code).'
          },
          radius: {
            type: 'integer',
            description: 'The maximum distance from the geographical coordinates in kilometers.'
          },
          radiusUnit: {
            type: 'string',
            enum: ['KM', 'MI'],
            description: 'The unit of measurement for the radius.'
          },
          hotelSource: {
            type: 'string',
            description: 'The source of the hotels to search.'
          }
        },
        required: ['cityCode']
      }
    }
  }
};

export { apiTool };