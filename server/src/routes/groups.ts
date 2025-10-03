import { Router } from 'express';
import * as groupController from '../controllers/groupController';

const router = Router();

router.get('/', groupController.getGroups);

export default router;