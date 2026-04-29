const router = require('express').Router();
const { categorizeExpense, parseNaturalLanguage } = require('../controllers/ai');

router.post('/categorize-expense', categorizeExpense);
router.post('/parse-expense', parseNaturalLanguage);

module.exports = router;
