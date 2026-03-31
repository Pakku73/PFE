import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { jwtDecode } from 'jwt-decode'

function Navbar() {
  const [isLogged, setIsLogged] = useState(false)
  const [canEdit, setCanEdit] = useState(false)
  const [isAdmin, setIsAdmin] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const headerRef = useRef(null)
  const navigate = useNavigate()

  useEffect(() => {
    const token = localStorage.getItem('token')
    setIsLogged(Boolean(token))

    if (token) {
      try {
        const decoded = jwtDecode(token)
        const roles = Array.isArray(decoded.roles)
          ? decoded.roles
          : decoded.roles
          ? [decoded.roles]
          : []
        const permissions = Array.isArray(decoded.permissions)
          ? decoded.permissions
          : decoded.permissions
          ? [decoded.permissions]
          : []
        const editorialRoles = [...roles, ...permissions]
        const canEditProfile = editorialRoles.some((role) =>
          ['admin', 'editor', 'chiefeditor', 'Admin', 'Editor', 'ChiefEditor'].includes(role)
        )
        const isAdminUser = editorialRoles.some((role) =>
          ['admin', 'Admin'].includes(role)
        )
        setCanEdit(canEditProfile)
        setIsAdmin(isAdminUser)
      } catch {
        setCanEdit(false)
        setIsAdmin(false)
      }
    }
  }, [])

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setMenuOpen(false)
      }
    }

    document.addEventListener('click', handleClickOutside)
    return () => document.removeEventListener('click', handleClickOutside)
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('token')
    setIsLogged(false)
    setMenuOpen(false)
    navigate('/login')
  }

  return (
    <header ref={headerRef} className="relative z-50 bg-mainDark text-mainBlue border-b-4 border-mainBlue">
      <div className="mx-auto flex flex-wrap items-center justify-between gap-4 px-4 py-4 max-w-7xl">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="text-2xl font-black uppercase tracking-[0.2em] focus:outline-none"
          >
            pfe
          </button>

        </div>

        <div className="hidden lg:flex items-center gap-8 text-sm font-medium">
          <Link to="/articles" className="transition hover:text-white">
            Actualité
          </Link>
          <Link to="/tests" className="transition hover:text-white">
            Tests
          </Link>
        </div>

        <div className="flex flex-1 min-w-[220px] max-w-xl items-center">
          <input
            type="search"
            aria-label="Recherche"
            placeholder="Rechercher..."
            className="w-full rounded-full border border-mainBlue/30 bg-[#111827] px-4 py-2 text-sm text-mainBlue outline-none transition focus:border-mainBlue focus:ring-2 focus:ring-mainBlue/40"
          />
        </div>

        <div className="hidden lg:flex items-center gap-8 text-sm font-medium">
          <Link to="/interview" className="transition hover:text-white">
            Interview
          </Link>
          <Link to="/community" className="transition hover:text-white">
            Communauter
          </Link>
          {isLogged ? (
            <div className="relative">
              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                className="rounded-full border border-mainBlue bg-transparent px-5 py-2 text-sm font-semibold text-mainBlue transition hover:bg-mainBlue/10"
              >
                Profile
              </button>
              {menuOpen && (
                <div className="absolute right-0 mt-3 w-44 overflow-hidden rounded-2xl border border-mainBlue/50 bg-mainDark p-2 text-sm shadow-xl lg:block z-50">
                  {isAdmin && (
                    <Link
                      to="/admin-panel"
                      className="block rounded-xl px-4 py-2 text-left text-mainBlue transition hover:bg-mainBlue/10"
                    >
                      Panneau admin
                    </Link>
                  )}
                  {canEdit && (
                    <Link
                      to="/editor"
                      className="block rounded-xl px-4 py-2 text-left text-mainBlue transition hover:bg-mainBlue/10"
                    >
                      Rédaction
                    </Link>
                  )}
                  <button
                    onClick={handleLogout}
                    className="w-full rounded-xl px-4 py-2 text-left text-mainBlue transition hover:bg-mainBlue/10"
                  >
                    Déconnexion
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link
              to="/login"
              className="rounded-full border border-mainBlue bg-transparent px-5 py-2 text-sm font-semibold text-mainBlue transition hover:bg-mainBlue hover:text-mainDark"
            >
              Login
            </Link>
          )}
        </div>
      </div>

      {menuOpen && (
        <div className="lg:hidden absolute inset-x-0 top-full z-50 bg-mainDark border-t border-mainBlue/30">
          <div className="mx-auto max-w-7xl px-4 py-4">
            <div className="flex flex-col gap-4">
              <Link
                to="/articles"
                className="rounded-2xl px-4 py-3 text-sm font-semibold text-mainBlue transition hover:bg-mainBlue/10"
              >
                Actualité
              </Link>
              <Link
                to="/tests"
                className="rounded-2xl px-4 py-3 text-sm font-semibold text-mainBlue transition hover:bg-mainBlue/10"
              >
                Tests
              </Link>
              <Link
                to="/interview"
                className="rounded-2xl px-4 py-3 text-sm font-semibold text-mainBlue transition hover:bg-mainBlue/10"
              >
                Interview
              </Link>
              <Link
                to="/community"
                className="rounded-2xl px-4 py-3 text-sm font-semibold text-mainBlue transition hover:bg-mainBlue/10"
              >
                Communauter
              </Link>
              {isAdmin && (
                <Link
                  to="/admin-panel"
                  className="rounded-2xl px-4 py-3 text-sm font-semibold text-mainBlue transition hover:bg-mainBlue/10"
                >
                  Admin Panel
                </Link>
              )}
              {canEdit && (
                <Link
                  to="/editor"
                  className="rounded-2xl px-4 py-3 text-sm font-semibold text-mainBlue transition hover:bg-mainBlue/10"
                >
                  Rédaction
                </Link>
              )}
            </div>
            <div className="my-4 h-px bg-mainBlue/20" />
            <div>
              {isLogged ? (
                <button
                  onClick={handleLogout}
                  className="w-full rounded-full border border-mainBlue bg-transparent px-5 py-3 text-sm font-semibold text-mainBlue transition hover:bg-mainBlue/10"
                >
                  Déconnexion
                </button>
              ) : (
                <Link
                  to="/login"
                  className="block rounded-full border border-mainBlue bg-transparent px-5 py-3 text-center text-sm font-semibold text-mainBlue transition hover:bg-mainBlue hover:text-mainDark"
                >
                  Login
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  )
}

export default Navbar;