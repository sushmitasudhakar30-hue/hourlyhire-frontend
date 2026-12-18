import adminRoutes from '../modules/admin/routes';
import verificationRoutes from '../modules/verification/routes';
import complaintsRoutes from '../modules/complaints/routes';
import analyticsRoutes from '../modules/analytics/routes';
import workerRoutes from '../modules/worker/routes';
import attendanceRoutes from '../modules/attendance/routes';
import notificationRoutes from '../modules/notifications/routes';
import reviewRoutes from '../modules/reviews/routes';
import employerRoutes from '../modules/employer/routes';
import discoveryRoutes from '../modules/discovery/routes';
import bookingRoutes from '../modules/booking/routes';
import authRoutes from '../modules/auth/routes';
import publicRoutes from '../modules/services/routes';

/**
 * Route registry. Each module exports its own routes.
 * Agreed prefixes: / (public), /admin, /worker, /employer.
 * Edit this file only via a PR approved by the team lead.
 */
export const routeGroups = {
  public: [...publicRoutes, ...authRoutes],
  admin: [...adminRoutes, ...verificationRoutes, ...complaintsRoutes, ...analyticsRoutes],
  worker: [...workerRoutes, ...attendanceRoutes, ...notificationRoutes, ...reviewRoutes],
  employer: [...employerRoutes, ...discoveryRoutes, ...bookingRoutes],
};
