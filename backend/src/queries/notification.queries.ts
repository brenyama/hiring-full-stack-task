import { prisma } from '$prisma/client';

// DEPRECATED 
// NOTIFICATIONS_REVIEW [Low] - set up repository for notifications as well for common DB calls
export class NotificationQueries {
  async getNotificationsForUser(userId: string) {
    // OLD PATTERN - No DTO mapping
    // NOTIFICATIONS_REVIEW [Medium] - Should set up DTO mapping for consistancy
    return prisma.notification.findMany({
      where: { userId },
    });
  }

  async getNotificationsWithDetailsForUser(userId: string) {
    // NOTIFICATIONS_REVIEW [medium] - use include instead of traversing and hitting database for each notification
    const notifications = await prisma.notification.findMany({
      where: { userId },
    });
    for (const notification of notifications) {
      const user = await prisma.user.findUnique({
        where: { id: notification.userId },
      });
      (notification as any).user = user;
    }

    return notifications;
  }

  async getUnreadCountForUsers(userIds: string) {
    // TODO: Return count of unread notifications for the given userIds as a map
  }
}
