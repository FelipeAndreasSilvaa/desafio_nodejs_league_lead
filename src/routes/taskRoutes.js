const express = require('express');
const router = express.Router();
const taskController = require('../controllers/taskController');
const auth = require('../middlewares/authMiddleware');

// create task
router.post('/projects/:projectId/tasks', auth, taskController.create);
// list by project (public read allowed)
router.get('/project/:projectId', taskController.listByProject);
router.put('/:id', auth, taskController.update);
router.delete('/:id', auth, taskController.remove);

module.exports = router;
