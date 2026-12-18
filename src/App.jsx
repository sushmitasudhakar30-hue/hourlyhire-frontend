import { Navigate, Route, Routes } from 'react-router-dom';
import PublicLayout from './layouts/PublicLayout';
import AdminLayout from './layouts/AdminLayout';
import WorkerLayout from './layouts/WorkerLayout';
import EmployerLayout from './layouts/EmployerLayout';
import { routeGroups } from './routes';

function renderRoutes(list) {
  return list.map((r) =>
    r.path === '' ? (
      <Route key="index" index element={r.element} />
    ) : (
      <Route key={r.path} path={r.path} element={r.element} />
    )
  );
}

function NotFound() {
  return (
    <>
      <h1>Page not found</h1>
      <p>Check the address or go back to the home page.</p>
    </>
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        {renderRoutes(routeGroups.public)}
        <Route path="*" element={<NotFound />} />
      </Route>
      {[
        ['admin', AdminLayout],
        ['worker', WorkerLayout],
        ['employer', EmployerLayout],
      ].map(([base, Layout]) => (
        <Route key={base} path={base} element={<Layout />}>
          <Route index element={<Navigate to={routeGroups[base][0].path} replace />} />
          {renderRoutes(routeGroups[base])}
        </Route>
      ))}
    </Routes>
  );
}
