import DashboardLayout from './DashboardLayout';
import { routeGroups } from '../routes';

export default function WorkerLayout() {
  return <DashboardLayout title="Worker" base="/worker" routes={routeGroups.worker} />;
}
