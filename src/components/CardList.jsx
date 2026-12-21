
import Card from './Card'

function CardList() {
  return (
    <section className="cards-section">
      <h2>What I Learned</h2>
      <div className="grid">
        <Card title="Colours" text="HEX, RGB, contrast & consistent palette" color="#FFE8E8" />
        <Card title="Fonts" text="Font family, size, weight & hierarchy" color="#E8F0FF" />
        <Card title="Spacing" text="Margin, padding, gap for clean layout" color="#FFF4D6" />
        <Card title="Flexbox" text="Navbar, buttons & 1D alignment" color="#E8FFE8" />
        <Card title="Grid" text="Cards & 2D layout with columns" color="#F3E8FF" />
        <Card title="Phone Layout" text="Media queries for responsive mobile" color="#E0FFFF" />
      </div>
    </section>
  )
}
export default CardList