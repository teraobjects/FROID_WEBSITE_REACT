export default function PageHead({ title, compact = false, children }) {
  return (
    <section className={compact ? "pagehead pagehead-compact" : "pagehead"}>
      <div className="wrap">
        <h1>{title}</h1>
        {children}
      </div>
    </section>
  );
}
