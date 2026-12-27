export default function SectionHead({ label, title, note, width }) {
  return (
    <div className="head">
      <p className="eyebrow">{label}</p>
      <div className="head-row">
        <h2 style={{ maxWidth: width }}>{title}</h2>
        {note && <p className="note">{note}</p>}
      </div>
    </div>
  )
}
