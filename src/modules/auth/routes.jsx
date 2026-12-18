import ModulePlaceholder from '../../components/ModulePlaceholder';

// Owner edits ONLY this module folder. Replace each placeholder element with the real page.
export default [
  {
    path: 'login',
    element: (
      <ModulePlaceholder
        title="Log in"
        owner="Praveen"
        deliverable="Login screen"
      />
    ),
  },
  {
    path: 'register',
    element: (
      <ModulePlaceholder
        title="Register"
        owner="Praveen"
        deliverable="Employer registration"
      />
    ),
  },
  {
    path: 'forgot-password',
    element: (
      <ModulePlaceholder
        title="Forgot password"
        owner="Praveen"
        deliverable="Forgot and reset password"
      />
    ),
  },
];
