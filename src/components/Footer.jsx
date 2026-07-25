import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="brand footer-brand">
        <img src="/rushi-mark.svg" alt="" />
        <span>SPIN RUSH <strong>HEROES</strong></span>
      </div>
      <p>Fast runs. Wild heroes. One more match.</p>
      <div className="footer-links">
        <Link to="/download">Download</Link>
        <Link to="/privacy">Privacy Policy</Link>
        <a href="mailto:fmginteractivestudio@gmail.com">Contact</a>
      </div>
      <small>© {new Date().getFullYear()} Spin Rush Heroes. All rights reserved.</small>
    </footer>
  )
}
