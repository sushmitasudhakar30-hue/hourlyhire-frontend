import DashboardLayout from './DashboardLayout';
import { routeGroups } from '../routes';

export default function EmployerLayout() {
  return <DashboardLayout title="Employer" base="/employer" routes={routeGroups.employer} />;
}
