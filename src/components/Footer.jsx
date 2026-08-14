import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <a href="#top" className="footer-logo">
          <span className="footer-logo-mark" aria-hidden="true" />
          Ng Wen Jing
        </a>
        <p className="footer-note">
          Built with React &amp; Vite · Singapore
        </p>
        <p className="footer-year">© {new Date().getFullYear()}</p>
      </div>
    </footer>
  )
}
