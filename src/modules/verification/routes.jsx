import ModulePlaceholder from '../../components/ModulePlaceholder';

// Owner edits ONLY this module folder. Replace each placeholder element with the real page.
export default [
  {
    path: 'users',
    label: 'Users',
    element: (
      <ModulePlaceholder
        title="User Management"
        owner="Vishwajeeth"
        deliverable="User management, worker verification queue, service categories"
      />
    ),
  },
  {
    path: 'verification',
    label: 'Verification',
    element: (
      <ModulePlaceholder
        title="Worker Verification"
        owner="Vishwajeeth"
        deliverable="Pending, Verified, Rejected, Needs Update queue"
      />
    ),
  },
  {
    path: 'categories',
    label: 'Categories',
    element: (
      <ModulePlaceholder
        title="Service Categories"
        owner="Vishwajeeth"
        deliverable="Add, edit and delete categories"
      />
    ),
  },
];
