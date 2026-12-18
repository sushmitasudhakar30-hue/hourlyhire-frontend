import Card from './Card';

/** Temporary screen. The module owner replaces this with the real page. */
export default function ModulePlaceholder({ title, owner, deliverable }) {
  return (
    <>
      <h1>{title}</h1>
      <Card>
        <p>Owner: <strong>{owner}</strong></p>
        <p>{deliverable}</p>
        <p>Replace this placeholder with the real screen (mock data first).</p>
      </Card>
    </>
  );
}
