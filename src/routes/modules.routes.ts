// const express = require('express');
// const router = express.Router();
import { Router } from "express";
import authenticate from "../middleware/authenticate";
const ModuleController = require('../controllers/ModuleController');
const router = Router();
// const authenticate = require('../middleware/authenticate');

router.get('/', authenticate, ModuleController.list);
router.post('/', authenticate, ModuleController.create);

module.exports = router;
