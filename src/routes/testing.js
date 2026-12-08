const testingRouter = require('express').Router()
const { resetDatabase } = require('../controllers/testing')

testingRouter.post('/reset', resetDatabase)

module.exports = testingRouter