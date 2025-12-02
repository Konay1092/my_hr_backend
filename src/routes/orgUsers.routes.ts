const express = require('express');
const router = express.Router();
const OrgUserController = require('../controllers/OrgUserController');
const authenticate = require('../middleware/authenticate');

router.post('/', authenticate, OrgUserController.create);

module.exports = router;
