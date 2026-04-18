import { Router } from 'express';

const router = Router();

// Root route
router.get('/', (req, res) => {
  res.json({
    message: 'Welcome to petshopsystem API',
    version: '1.0.0',
  });
});

export default router;
