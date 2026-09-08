export function SectionHead({ no, label, note }: { no: string; label: string; note: string }) {
  return (
    <header className="shead">
      <span className="lbl no">{no}</span>
      <span className="lbl">{label}</span>
      <p className="nt">{note}</p>
    </header>
  );
}
