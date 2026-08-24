const express = require('express');
const { get: redisGet } = require('../redis')
const router = express.Router();

/* GET usage statistics. */
router.get('/', async (_, res) => {
  const added_todos = Number(await redisGet('added_todos')) || 0

  res.send({ added_todos });
});

module.exports = router;
