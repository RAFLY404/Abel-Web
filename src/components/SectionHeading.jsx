export default function SectionHeading({ children }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{children}</p>
      <span className="heading-line" />
    </div>
  );
}
