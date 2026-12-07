export default function PageHead({ title, children }) {
  return (
    <section className="pagehead">
      <div className="wrap">
        <h1>{title}</h1>
        {children}
      </div>
    </section>
  );
}
