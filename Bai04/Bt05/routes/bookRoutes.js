
const express = require('express');
const router = express.Router();
const controller = require('../controllers/bookController');

router.get('/', controller.index);
router.get('/add', controller.create);
router.post('/add', controller.store);
router.get('/detail/:id', controller.detail);
router.get('/edit/:id', controller.edit);
router.post('/edit/:id', controller.update);
router.post('/delete/:id', controller.remove);

module.exports = router;
