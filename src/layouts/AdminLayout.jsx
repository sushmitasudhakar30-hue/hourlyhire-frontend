import DashboardLayout from './DashboardLayout';
import { routeGroups } from '../routes';

export default function AdminLayout() {
  return <DashboardLayout title="Admin" base="/admin" routes={routeGroups.admin} />;
}
