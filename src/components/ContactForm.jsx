import { useState, useEffect } from 'react'

function ContactForm() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [list, setList] = useState([])
  const [success, setSuccess] = useState('')

  useEffect(() => {
    document.title = `Messages: ${list.length}`
  }, [list])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!name || !email || !message) {
      alert('Please fill all fields')
      return
    }
    setList([...list, { name, email, message }])
    setSuccess(`Thanks ${name}! Form submitted.`)
    setName(''); setEmail(''); setMessage('')
  }

  return (
    <div style={{ maxWidth: '500px', margin: '30px auto', padding: '20px', border: '1px solid #ccc', borderRadius: '10px' }}>
      <h2>Contact Form</h2>
      <p>Total Messages: {list.length}</p>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <input placeholder="Your Name" value={name} onChange={(e) => setName(e.target.value)} />
        <input placeholder="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <textarea placeholder="Your Message" value={message} onChange={(e) => setMessage(e.target.value)} />
        <button type="submit">Submit Form</button>
      </form>

      {success && <p style={{ color: 'green' }}>{success}</p>}
      <p>Live Preview: {name} - {email}</p>

      {list.map((item, i) => (
        <div key={i} style={{ border: '1px solid #ddd', padding: '10px', marginTop: '10px' }}>
          <b>{item.name}</b> ({item.email}) <br /> {item.message}
        </div>
      ))}
    </div>
  )
}

export default ContactForm