import { Router } from 'express';
import {
  createCrmRecord,
  deleteCrmRecord,
  listCrmRecords,
  updateCrmRecord,
} from '../controllers/crmController.js';
import { protect } from '../middleware/auth.js';

const router = Router();

router.use(protect);

router.get('/', listCrmRecords);
router.post('/', createCrmRecord);
router.patch('/:id', updateCrmRecord);
router.delete('/:id', deleteCrmRecord);

export default router;
