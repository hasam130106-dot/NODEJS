
const express = require('express');
const router = express.Router();
const scoreController = require('../controllers/scoreController');

router.get('/', scoreController.showForm);
router.post('/calculate', scoreController.calculateScore);

module.exports = router;
