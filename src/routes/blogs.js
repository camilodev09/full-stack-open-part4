const express = require('express')
const router = express.Router()
const blogController = require('../controllers/blogs')
const { userExtractor } = require('../utils/middlewares')

router.get('/', blogController.getBlogs)
router.post('/', userExtractor, blogController.createBlog)
router.delete('/:id', userExtractor, blogController.deleteBlog)
router.put('/:id', blogController.updateBlog)

module.exports = router
