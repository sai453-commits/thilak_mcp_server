import { getAccessToken } from '../../../lib/auth.js';

/**
 * Function to predict flight delays using the Amadeus API.
 *
 * @param {Object} args - Arguments for the flight delay prediction.
 * @param {string} args.originLocationCode - The IATA code for the origin location.
 * @param {string} args.destinationLocationCode - The IATA code for the destination location.
 * @param {string} args.departureDate - The date of departure in YYYY-MM-DD format.
 * @param {string} args.departureTime - The time of departure in HH:mm:ss format.
 * @param {string} args.arrivalDate - The date of arrival in YYYY-MM-DD format.
 * @param {string} args.arrivalTime - The time of arrival in HH:mm:ss format.
 * @param {string} args.aircraftCode - The aircraft code.
 * @param {string} args.carrierCode - The carrier code.
 * @param {string} args.flightNumber - The flight number.
 * @param {string} args.duration - The duration of the flight.
 * @returns {Promise<Object>} - The result of the flight delay prediction.
 */
const executeFunction = async ({
  originLocationCode,
  destinationLocationCode,
  departureDate,
  departureTime,
  arrivalDate,
  arrivalTime,
  aircraftCode,
  carrierCode,
  flightNumber,
  duration
}) => {
  const baseUrl = 'https://test.api.amadeus.com';
  const token = await getAccessToken();
  try {
    // Construct the URL with query parameters
    const url = new URL(`${baseUrl}/v1/travel/predictions/flight-delay`);
    url.searchParams.append('originLocationCode', originLocationCode);
    url.searchParams.append('destinationLocationCode', destinationLocationCode);
    url.searchParams.append('departureDate', departureDate);
    url.searchParams.append('departureTime', departureTime);
    url.searchParams.append('arrivalDate', arrivalDate);
    url.searchParams.append('arrivalTime', arrivalTime);
    url.searchParams.append('aircraftCode', aircraftCode);
    url.searchParams.append('carrierCode', carrierCode);
    url.searchParams.append('flightNumber', flightNumber);
    url.searchParams.append('duration', duration);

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
    console.error('Error predicting flight delays:', error);
    return {
      error: `An error occurred while predicting flight delays: ${error instanceof Error ? error.message : JSON.stringify(error)}`
    };
  }
};

/**
 * Tool configuration for predicting flight delays using the Amadeus API.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'predict_flight_delay',
      description: 'Predict flight delays using the Amadeus API.',
      parameters: {
        type: 'object',
        properties: {
          originLocationCode: {
            type: 'string',
            description: 'The IATA code for the origin location.'
          },
          destinationLocationCode: {
            type: 'string',
            description: 'The IATA code for the destination location.'
          },
          departureDate: {
            type: 'string',
            description: 'The date of departure in YYYY-MM-DD format.'
          },
          departureTime: {
            type: 'string',
            description: 'The time of departure in HH:mm:ss format.'
          },
          arrivalDate: {
            type: 'string',
            description: 'The date of arrival in YYYY-MM-DD format.'
          },
          arrivalTime: {
            type: 'string',
            description: 'The time of arrival in HH:mm:ss format.'
          },
          aircraftCode: {
            type: 'string',
            description: 'The aircraft code.'
          },
          carrierCode: {
            type: 'string',
            description: 'The carrier code.'
          },
          flightNumber: {
            type: 'string',
            description: 'The flight number.'
          },
          duration: {
            type: 'string',
            description: 'The duration of the flight.'
          }
        },
        required: [
          'originLocationCode',
          'destinationLocationCode',
          'departureDate',
          'departureTime',
          'arrivalDate',
          'arrivalTime',
          'aircraftCode',
          'carrierCode',
          'flightNumber',
          'duration'
        ]
      }
    }
  }
};

export { apiTool };