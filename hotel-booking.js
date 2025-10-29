import { getAccessToken } from '../../../lib/auth.js';

/**
 * Function to book a hotel using the Amadeus API.
 *
 * @param {Object} args - The booking details.
 * @param {string} args.offerId - The offer ID for the hotel booking.
 * @param {Array<Object>} args.guests - The list of guests for the booking.
 * @param {Array<Object>} args.payments - The payment details for the booking.
 * @param {Array<Object>} args.rooms - The room details for the booking.
 * @returns {Promise<Object>} - The result of the hotel booking.
 */
const executeFunction = async ({ offerId, guests, payments, rooms }) => {
  const baseUrl = 'https://test.api.amadeus.com';
  const token = await getAccessToken();
  const bookingData = {
    data: {
      offerId,
      guests,
      payments,
      rooms
    }
  };

  try {
    // Perform the fetch request
    const response = await fetch(`${baseUrl}/v1/booking/hotel-bookings`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(bookingData)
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
    console.error('Error booking hotel:', error);
    return {
      error: `An error occurred while booking the hotel: ${error instanceof Error ? error.message : JSON.stringify(error)}`
    };
  }
};

/**
 * Tool configuration for hotel booking using the Amadeus API.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'book_hotel',
      description: 'Book a hotel using the Amadeus API.',
      parameters: {
        type: 'object',
        properties: {
          offerId: {
            type: 'string',
            description: 'The offer ID for the hotel booking.'
          },
          guests: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                id: {
                  type: 'integer',
                  description: 'The ID of the guest.'
                },
                name: {
                  type: 'object',
                  properties: {
                    title: { type: 'string' },
                    firstName: { type: 'string' },
                    lastName: { type: 'string' }
                  },
                  required: ['title', 'firstName', 'lastName']
                },
                contact: {
                  type: 'object',
                  properties: {
                    phone: { type: 'string' },
                    email: { type: 'string' }
                  },
                  required: ['phone', 'email']
                }
              },
              required: ['id', 'name', 'contact']
            },
            description: 'The list of guests for the booking.'
          },
          payments: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                id: {
                  type: 'integer',
                  description: 'The ID of the payment method.'
                },
                method: {
                  type: 'string',
                  description: 'The payment method.'
                },
                card: {
                  type: 'object',
                  properties: {
                    vendorCode: { type: 'string' },
                    cardNumber: { type: 'string' },
                    expiryDate: { type: 'string' }
                  },
                  required: ['vendorCode', 'cardNumber', 'expiryDate']
                }
              },
              required: ['id', 'method', 'card']
            },
            description: 'The payment details for the booking.'
          },
          rooms: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                guestIds: {
                  type: 'array',
                  items: { type: 'integer' },
                  description: 'The IDs of the guests in the room.'
                },
                paymentId: {
                  type: 'integer',
                  description: 'The ID of the payment method used for this room.'
                },
                specialRequest: {
                  type: 'string',
                  description: 'Any special requests for the room.'
                }
              },
              required: ['guestIds', 'paymentId']
            },
            description: 'The room details for the booking.'
          }
        },
        required: ['offerId', 'guests', 'payments', 'rooms']
      }
    }
  }
};

export { apiTool };