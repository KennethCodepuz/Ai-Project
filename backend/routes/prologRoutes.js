const { Router } = require('express')
const { initialGet, getRestaurantsPost } = require('../controllers/prologControllers.js');

const router = Router();

router.get('/all', initialGet);

router.post('/filter', getRestaurantsPost);


module.exports = router;