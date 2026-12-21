function Navbar({ title }) {
  return (
    <nav className="navbar">
      <h2>{title}</h2>
      <div className="nav-links">
        <a href="#">Home</a>
        <a href="#">Learn</a>
        <button>Login</button>
      </div>
    </nav>
  )
}
export default Navbar