import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="border-t-4 border-mainBlue bg-mainDark text-mainBlue">
      <div className="mx-auto max-w-7xl px-4 py-10 text-center space-y-4">
        <p className="text-lg font-semibold uppercase tracking-[0.16em]">pfe journal</p>
        <p className="text-sm text-mainBlue/80">2025</p>
        <div className="flex flex-wrap justify-center gap-6 text-sm">
          <Link to="/mentions-legales" className="transition hover:text-white">
            mentions légales
          </Link>
          <p>|</p>
          <Link to="/cgu" className="transition hover:text-white">
            CGU
          </Link>
          <p>|</p>
          <Link to="/cookies" className="transition hover:text-white">
            cookies
          </Link>
        </div>
      </div>
    </footer>
  )
}

export default Footer;