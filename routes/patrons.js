const express = require('express');
const router = express.Router();
const patronController = require('../controllers/patronController');

router.get('/summary', patronController.showSummaryPatron);
router.get('/', patronController.listAllPatrons);
router.get('/:id', patronController.listOnePatron);

module.exports = router;