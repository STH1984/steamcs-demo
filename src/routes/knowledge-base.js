const express = require('express');
const router = express.Router();

// GET /api/knowledge-base - List KB documents
router.get('/', (req, res) => {
  res.json({
    success: true,
    data: [],
    message: 'List knowledge base endpoint - to be implemented in Sprint 1.1'
  });
});

// POST /api/knowledge-base - Create KB document
router.post('/', (req, res) => {
  res.json({
    success: true,
    message: 'Create knowledge base endpoint - to be implemented in Sprint 1.1'
  });
});

// PUT /api/knowledge-base/:id - Update KB document
router.put('/:id', (req, res) => {
  res.json({
    success: true,
    message: 'Update knowledge base endpoint - to be implemented in Sprint 1.1'
  });
});

// DELETE /api/knowledge-base/:id - Delete KB document
router.delete('/:id', (req, res) => {
  res.json({
    success: true,
    message: 'Delete knowledge base endpoint - to be implemented in Sprint 1.1'
  });
});

module.exports = router;
