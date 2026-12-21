function Hero({ heading, sub }) {
  return (
    <section className="hero">
      <h1>{heading}</h1>
      <p>{sub}</p>
      <button className="hero-btn">Start Learning</button>
    </section>
  )
}
export default Hero