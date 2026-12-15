/** 
 * Summary: Helper functions used by the routers. Creates the JSON message
 *          returned when a request does not match any data, and finds the
 *          items that match a specified country.
 *  
 * File: helpers.js
 * Author: Anna Running Rabbit
*/

// creates the JSON message returned when a request does not match any data
const jsonMessage = (msg) => {
    return { message: msg };
};

// returns the items whose country matches the specified country
const matchCountry = (data, property, country) => {
    const countryToFind = country.toLowerCase();
    return data.filter(item => item[property].toLowerCase() === countryToFind);
};

module.exports = {
    jsonMessage,
    matchCountry
};