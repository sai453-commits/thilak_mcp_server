import { getAccessToken } from '../../../lib/auth.js';

/**
 * Function to find hotels by geographical coordinates using the Amadeus API.
 *
 * @param {Object} args - Arguments for the hotel search.
 * @param {number} args.latitude - The latitude of the searched geographical point.
 * @param {number} args.longitude - The longitude of the searched geographical point.
 * @param {number} [args.radius=5] - Maximum distance from the geographical coordinates in kilometers.
 * @param {string} [args.radiusUnit='KM'] - Unit of measurement for the radius.
 * @param {string} [args.chainCodes=''] - Array of hotel chain codes.
 * @param {string} [args.amenities=''] - List of amenities.
 * @param {string} [args.ratings=''] - Hotel star ratings.
 * @param {string} [args.hotelSource='ALL'] - Source of the hotels.
 * @returns {Promise<Object>} - The result of the hotel search.
 */
const executeFunction = async ({ latitude, longitude, radius = 5, radiusUnit = 'KM', chainCodes = '', amenities = '', ratings = '', hotelSource = 'ALL' }) => {
  const baseUrl = 'https://test.api.amadeus.com';
  const token = await getAccessToken();
  try {
    // Construct the URL with query parameters
    const url = new URL(`${baseUrl}/v1/reference-data/locations/hotels/by-geocode`);
    url.searchParams.append('latitude', latitude);
    url.searchParams.append('longitude', longitude);
    if (radius) url.searchParams.append('radius', radius);
    if (radiusUnit) url.searchParams.append('radiusUnit', radiusUnit);
    if (chainCodes) url.searchParams.append('chainCodes', chainCodes);
    if (amenities) url.searchParams.append('amenities', amenities);
    if (ratings) url.searchParams.append('ratings', ratings);
    if (hotelSource) url.searchParams.append('hotelSource', hotelSource);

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
    console.error('Error finding hotels by geocode:', error);
    return {
      error: `An error occurred while finding hotels: ${error instanceof Error ? error.message : JSON.stringify(error)}`
    };
  }
};

/**
 * Tool configuration for finding hotels by geocode using the Amadeus API.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'find_hotels_by_geocode',
      description: 'Find hotels by geographical coordinates using the Amadeus API.',
      parameters: {
        type: 'object',
        properties: {
          latitude: {
            type: 'number',
            description: 'The latitude of the searched geographical point.'
          },
          longitude: {
            type: 'number',
            description: 'The longitude of the searched geographical point.'
          },
          radius: {
            type: 'number',
            description: 'Maximum distance from the geographical coordinates in kilometers.'
          },
          radiusUnit: {
            type: 'string',
            enum: ['KM', 'MI'],
            description: 'Unit of measurement for the radius.'
          },
          chainCodes: {
            type: 'string',
            description: 'Array of hotel chain codes.'
          },
          amenities: {
            type: 'string',
            description: 'List of amenities.'
          },
          ratings: {
            type: 'string',
            description: 'Hotel star ratings.'
          },
          hotelSource: {
            type: 'string',
            description: 'Source of the hotels.'
          }
        },
        required: ['latitude', 'longitude']
      }
    }
  }
};

export { apiTool };