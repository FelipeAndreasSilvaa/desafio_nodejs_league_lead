const express = require('express');
const router = express.Router();
const projectController = require('../controllers/projectController');
const taskController = require('../controllers/taskController'); // import taskController
const auth = require('../middlewares/authMiddleware');

// public listing
router.get('/', projectController.list);

// protected
router.post('/', auth, projectController.create);
router.get('/:id', auth, projectController.get);
router.put('/:id', auth, projectController.update);
router.delete('/:id', auth, projectController.remove);
router.post('/:id/link-github', auth, projectController.linkGithub);
router.post('/:projectId/tasks', auth, taskController.create);
router.get('/:id/github/:username', auth, projectController.getGithubRepos);




module.exports = router;
