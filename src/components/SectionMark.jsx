export default function SectionMark({ n, children }) {
  return (
    <p className="section-mark">
      <b>{String(n).padStart(2, "0")}</b>
      <span aria-hidden="true" className="h-px w-10 self-center bg-line" />
      <span>{children}</span>
    </p>
  );
}
