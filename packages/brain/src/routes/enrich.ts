import { Router } from 'express';
import { enrichmentService } from '../services/enrichment';
import { EnrichProfileRequestSchema } from '../schemas/profile';

const router = Router();

router.post('/enrich-profile', async (req, res) => {
  try {
    // Validate request
    const validatedBody = EnrichProfileRequestSchema.parse(req.body);

    // Enrich
    const profileEntity = await enrichmentService.enrichProfile(validatedBody.manualFormInput);

    // Return
    res.json(profileEntity);
  } catch (error: any) {
    if (error.name === 'ZodError') {
      return res.status(400).json({ error: 'Validation failed', details: error.errors });
    }
    console.error('Enrichment route error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
