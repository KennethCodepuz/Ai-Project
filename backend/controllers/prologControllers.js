const { error } = require('tau-prolog');
const { queryProlog, prologService} = require('../services/prologService.js');

const initialGet = async (req, res)  => {

  try {
    const userQuery = 'all_restaurants(Restaurant).'
    const result = await queryProlog(userQuery);

    if(!result || result.length === 0 ) {
      throw new Error('No restaurants found')
    }
    res.status(200).json(result)
  }catch (err) {
    res.status(404).json({ error: err.message });
  }
  
}

const getRestaurantsPost = async (req, res) => {

  try {
    const { city, cuisine, price, dish, touristSpot } = req.body;
    const atom = v => v === "any" ? "any" : v;
    const userQuery = `search_restaurant(Restaurant, ${atom(city)}, ${atom(cuisine)}, ${atom(price)}, ${atom(dish)}, ${atom(touristSpot)}).`;
    const result = await queryProlog(userQuery);

    if(!result || result.length === 0 ) {
      throw new Error('No restaurants found')
    }

    res.status(200).json(result)
  }catch (err) {
    res.status(404).json({ error: err.message});
  }
  
}

module.exports = {
  initialGet,
  getRestaurantsPost, 
}