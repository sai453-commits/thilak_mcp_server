import { getAccessToken } from '../../../lib/auth.js';

// Direct token generation for Claude Desktop compatibility
async function generateTokenDirect() {
  const clientId = 'fLUKAgNZctRHs5dDVT5xPJhHgqehYEse';
  const clientSecret = 'OyPjlnKea4PU7Qqa';
  
  const response = await fetch('https://test.api.amadeus.com/v1/security/oauth2/token', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams({
      grant_type: 'client_credentials',
      client_id: clientId,
      client_secret: clientSecret,
    }),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(`Direct auth failed: ${JSON.stringify(errorData)}`);
  }

  const data = await response.json();
  return data.access_token;
}

/**
 * Function to search for flight offers using the Amadeus API.
 *
 * @param {Object} args - The search parameters for flight offers.
 * @param {string} args.currencyCode - The currency code for the flight prices.
 * @param {Array} args.originDestinations - The list of origin and destination locations with departure date and time.
 * @param {Array} args.travelers - The list of travelers with their types and fare options.
 * @param {Array} args.sources - The sources for the flight offers.
 * @param {Object} args.searchCriteria - The criteria for searching flight offers including max offers and filters.
 * @returns {Promise<Object>} - The response from the flight offers search API.
 */
const executeFunction = async ({ currencyCode, originDestinations, travelers, sources, searchCriteria }) => {
  const url = 'https://test.api.amadeus.com/v2/shopping/flight-offers';
  
  try {
    // Get fresh token for each request to avoid Claude Desktop caching issues
    let token;
    try {
      token = await getAccessToken();
    } catch (authError) {
      console.error('Authentication failed, using direct token generation:', authError);
      // Direct token generation as fallback
      token = await generateTokenDirect();
    }
    
    // Validate token
    if (!token || typeof token !== 'string' || token.length < 10) {
      throw new Error('Invalid or missing access token');
    }
    
    const headers = {
      'Content-Type': 'application/json',
      'X-HTTP-Method-Override': 'GET',
      'Authorization': `Bearer ${token}`
    };

  const body = JSON.stringify({
    currencyCode,
    originDestinations,
    travelers,
    sources,
    searchCriteria
  });

    const response = await fetch(url, {
      method: 'POST',
      headers,
      body
    });

    console.log('API Response:', {
      status: response.status,
      statusText: response.statusText,
      ok: response.ok
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error('API Error Response:', errorData);
      throw new Error(JSON.stringify(errorData));
    }

    const data = await response.json();
    console.log('✅ Flight search successful, found offers:', data.data?.length || 0);
    return data;
    
  } catch (error) {
    console.error('Error searching for flight offers:', error);
    return {
      error: `An error occurred while searching for flight offers: ${error instanceof Error ? error.message : JSON.stringify(error)}`
    };
  }
};

/**
 * Tool configuration for searching flight offers using the Amadeus API.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'search_flight_offers',
      description: 'Search for flight offers using the Amadeus API.',
      parameters: {
        type: 'object',
        properties: {
          currencyCode: {
            type: 'string',
            description: 'The currency code for the flight prices.'
          },
          originDestinations: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                id: { type: 'string' },
                originLocationCode: { type: 'string' },
                destinationLocationCode: { type: 'string' },
                departureDateTimeRange: {
                  type: 'object',
                  properties: {
                    date: { type: 'string' },
                    time: { type: 'string' }
                  }
                }
              },
              required: ['id', 'originLocationCode', 'destinationLocationCode', 'departureDateTimeRange']
            },
            description: 'The list of origin and destination locations with departure date and time.'
          },
          travelers: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                id: { type: 'string' },
                travelerType: { type: 'string' },
                fareOptions: {
                  type: 'array',
                  items: { type: 'string' }
                }
              },
              required: ['id', 'travelerType', 'fareOptions']
            },
            description: 'The list of travelers with their types and fare options.'
          },
          sources: {
            type: 'array',
            items: { type: 'string' },
            description: 'The sources for the flight offers.'
          },
          searchCriteria: {
            type: 'object',
            properties: {
              maxFlightOffers: { type: 'integer' },
              flightFilters: {
                type: 'object',
                properties: {
                  cabinRestrictions: {
                    type: 'array',
                    items: {
                      type: 'object',
                      properties: {
                        cabin: { type: 'string' },
                        coverage: { type: 'string' },
                        originDestinationIds: {
                          type: 'array',
                          items: { type: 'string' }
                        }
                      },
                      required: ['cabin', 'coverage', 'originDestinationIds']
                    }
                  },
                  carrierRestrictions: {
                    type: 'object',
                    properties: {
                      excludedCarrierCodes: {
                        type: 'array',
                        items: { type: 'string' }
                      }
                    }
                  }
                }
              }
            },
            required: ['maxFlightOffers'],
            description: 'The criteria for searching flight offers including max offers and filters.'
          }
        },
        required: ['currencyCode', 'originDestinations', 'travelers', 'sources', 'searchCriteria']
      }
    }
  }
};

export { apiTool };