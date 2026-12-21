function Card({ title, text, color }) {
  return (
    <div className="card" style={{ background: color }}>
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  )
}
export default Card