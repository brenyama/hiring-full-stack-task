import { Request, Response, NextFunction } from 'express';
import { prisma } from '$prisma/client';
import { NotificationQueries } from '$queries/notification.queries';
import { NotificationService } from '$services/notification.service';

// NOTIFICATIONS_REVIEW [Medium] - refactor to define create services in notification.service.ts and call it here
// DEPRECATED - use services in controllers instead of
// direct/inline code executions of e.g. prisma calls
export class NotificationsController {
  private notificationQueries: NotificationQueries;
  private notificationService: NotificationService;

  constructor() {
    this.notificationQueries = new NotificationQueries();
    this.notificationService = new NotificationService();
  }

  /**
   * POST /api/notifications
   */
  async create(req: Request, res: Response, next: NextFunction): Promise<void> {
    // NOTIFICATIONS_REVIEW [medium] - validate message and type
    try {
      const notification = await prisma.notification.create({
        data: {
          userId: req.user!.id,
          message: req.body.message,
          type: req.body.type,
        },
      });

      res.json(notification);
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /api/notifications
   * Get all notifications for authenticated user
   */
  async getForUser(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const notifications = await this.notificationQueries.getNotificationsForUser(req.user!.id);
      res.json(notifications);
    } catch (error) {
      next(error);
    }
  }

  /**
   * PATCH /api/notifications/:id/read
   * Mark a notification as read for authenticated user
   */
  async markAsRead(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const notification = await this.notificationService.markAsRead(req.params.id, req.user!.id);
      res.json(notification);
    } catch (error) {
      if (error instanceof Error && error.message === 'Notification not found') {
        res.status(404).json({ error: 'Not Found', message: error.message });
        return;
      }
      next(error);
    }
  }
  
  /**
   * PATCH /api/notifications/read-batch
   * Mark a batch of notifications as read for authenticated user
   */
  async markBatchAsRead(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { notificationIds } = req.body;

      if (!Array.isArray(notificationIds) || notificationIds.length === 0) {
        res.status(400).json({ error: 'Bad Request', message: 'notificationIds must be a non-empty array' });
        return;
      }

      const result = await this.notificationService.markBatchAsRead(notificationIds, req.user!.id);
      res.json({ updated: result.count });
    } catch (error) {
      next(error);
    }
  }

  /**
   * PATCH /api/notifications/read-all
   * Mark all unread notifications as read for authenticated user
   */
  async markAllAsRead(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const result = await this.notificationService.markAllAsRead(req.user!.id);
      res.json({ updated: result.count });
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /api/notifications/unread-count
   * Get unread notification count for authenticated user
   */
  async getUnreadCount(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const count = await prisma.notification.count({
        where: {
          userId: req.user!.id,
          readAt: null,
        },
      });
      res.json({ count });
    } catch (error) {
      next(error);
    }
  }
}
