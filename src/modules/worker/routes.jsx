import ModulePlaceholder from '../../components/ModulePlaceholder';

// Owner edits ONLY this module folder. Replace each placeholder element with the real page.
export default [
  {
    path: 'dashboard',
    label: 'Dashboard',
    element: (
      <ModulePlaceholder
        title="Worker Dashboard"
        owner="Sushmitha"
        deliverable="Dashboard and profile management"
      />
    ),
  },
  {
    path: 'profile',
    label: 'Profile',
    element: (
      <ModulePlaceholder
        title="Worker Profile"
        owner="Sushmitha"
        deliverable="Profile, skills, rate, availability calendar"
      />
    ),
  },
];
