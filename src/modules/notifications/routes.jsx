import ModulePlaceholder from '../../components/ModulePlaceholder';

// Owner edits ONLY this module folder. Replace each placeholder element with the real page.
export default [
  {
    path: 'bookings',
    label: 'Booking Requests',
    element: (
      <ModulePlaceholder
        title="Booking Requests"
        owner="Nawaz"
        deliverable="Incoming requests, accept/reject, history"
      />
    ),
  },
  {
    path: 'notifications',
    label: 'Notifications',
    element: (
      <ModulePlaceholder
        title="Notifications"
        owner="Nawaz"
        deliverable="Notification center and reminders"
      />
    ),
  },
];
