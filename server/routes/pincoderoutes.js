const express = require('express');
const router = express.Router();
const { getareabypincode } = require('../controllers/pincode');
router.get('/:pincode', getareabypincode );//search pincode details by pincode
module.exports = router;