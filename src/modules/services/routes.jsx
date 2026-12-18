import ModulePlaceholder from '../../components/ModulePlaceholder';

// Owner edits ONLY this module folder. Replace each placeholder element with the real page.
export default [
  {
    path: '',
    label: 'Home',
    nav: true,
    element: (
      <ModulePlaceholder
        title="HourlyHire"
        owner="Kumarswamy"
        deliverable="Landing page and hero"
      />
    ),
  },
  {
    path: 'about',
    label: 'About',
    nav: true,
    element: (
      <ModulePlaceholder
        title="About Us"
        owner="Kumarswamy"
        deliverable="About Us"
      />
    ),
  },
  {
    path: 'how-it-works',
    label: 'How it works',
    nav: true,
    element: (
      <ModulePlaceholder
        title="How It Works"
        owner="Kumarswamy"
        deliverable="How It Works"
      />
    ),
  },
  {
    path: 'services',
    label: 'Services',
    nav: true,
    element: (
      <ModulePlaceholder
        title="Browse Services"
        owner="Kumarswamy"
        deliverable="Service categories and details"
      />
    ),
  },
  {
    path: 'faq',
    label: 'FAQ',
    nav: true,
    element: (
      <ModulePlaceholder
        title="FAQ"
        owner="Kumarswamy"
        deliverable="FAQ"
      />
    ),
  },
  {
    path: 'contact',
    label: 'Contact',
    nav: true,
    element: (
      <ModulePlaceholder
        title="Contact Us"
        owner="Kumarswamy"
        deliverable="Contact form"
      />
    ),
  },
  {
    path: 'terms',
    element: (
      <ModulePlaceholder
        title="Terms and Conditions"
        owner="Kumarswamy"
        deliverable="Terms and Conditions"
      />
    ),
  },
];
