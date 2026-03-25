import { Router } from 'express';
import { NotificationsController } from '$controllers/notifications';

const router: Router = Router();
const controller = new NotificationsController();

//NOTIFICATIONS_REVIEW [Low] - use User respository here when calling database queries instead of directly in these class functions
router.get('/', controller.getForUser);
router.get('/unread-count', controller.getUnreadCount);
router.post('/', controller.create);
router.patch('/read-batch', controller.markBatchAsRead.bind(controller));
router.patch('/read-all', controller.markAllAsRead.bind(controller));
router.patch('/:id/read', controller.markAsRead.bind(controller));

export default router;
