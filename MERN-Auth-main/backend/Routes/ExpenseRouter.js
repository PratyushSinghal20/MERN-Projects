const { fetchExpenses } = require('../Controllers/ExpenseController');
const {addExpenses} = require('../Controllers/ExpenseController')
const {deleteExpenses} = require('../Controllers/ExpenseController')

const router = require('express').Router();


router.get('/' ,fetchExpenses)

router.post('/' , addExpenses )

router.delete('/:expenseId' , deleteExpenses);

module.exports = router;