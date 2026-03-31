import { useMemo, useState } from 'react'
import { Helmet } from 'react-helmet-async'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'

const initialUsers = [
  {
    id: 1,
    email: 'editor@example.com',
    role: 'editor',
    status: 'active',
    permissions: ['create:article'],
  },
  {
    id: 2,
    email: 'chiefeditor@example.com',
    role: 'chiefeditor',
    status: 'active',
    permissions: ['create:article', 'publish:article'],
  },
  {
    id: 3,
    email: 'blocked.user@example.com',
    role: 'editor',
    status: 'blocked',
    permissions: ['create:article'],
  },
]

const availableRoles = ['editor', 'chiefeditor', 'admin']
const availablePermissions = ['create:article', 'publish:article', 'manage:users']

function AdminPanel() {
  const [users, setUsers] = useState(initialUsers)
  const [newUser, setNewUser] = useState({
    email: '',
    role: 'editor',
    permissions: [],
    status: 'active',
  })
  const [message, setMessage] = useState('')

  const activeUsers = useMemo(
    () => users.filter((user) => user.status === 'active'),
    [users]
  )
  const blockedUsers = useMemo(
    () => users.filter((user) => user.status === 'blocked'),
    [users]
  )

  const togglePermission = (permission) => {
    setNewUser((current) => {
      const hasPermission = current.permissions.includes(permission)
      return {
        ...current,
        permissions: hasPermission
          ? current.permissions.filter((item) => item !== permission)
          : [...current.permissions, permission],
      }
    })
  }

  const handleCreateUser = (event) => {
    event.preventDefault()
    if (!newUser.email.trim()) {
      setMessage('Veuillez renseigner une adresse e-mail valide.')
      return
    }

    const userExists = users.some(
      (user) => user.email.toLowerCase() === newUser.email.toLowerCase()
    )
    if (userExists) {
      setMessage('Ce compte existe déjà.')
      return
    }

    setUsers((current) => [
      ...current,
      {
        id: Date.now(),
        email: newUser.email.trim(),
        role: newUser.role,
        status: newUser.status,
        permissions: newUser.permissions,
      },
    ])
    setMessage('Utilisateur créé avec succès.')
    setNewUser({
      email: '',
      role: 'editor',
      permissions: [],
      status: 'active',
    })
  }

  const handleToggleStatus = (id) => {
    setUsers((current) =>
      current.map((user) =>
        user.id === id
          ? {
              ...user,
              status: user.status === 'active' ? 'blocked' : 'active',
            }
          : user
      )
    )
  }

  const handleChangeRole = (id, newRole) => {
    setUsers((current) =>
      current.map((user) =>
        user.id === id
          ? {
              ...user,
              role: newRole,
            }
          : user
      )
    )
  }

  return (
    <div className="min-h-screen bg-[#0e111b] text-white">
      <Helmet>
        <title>PFE | Panneau admin</title>
        <meta
          name="description"
          content="Panneau d'administration pour gérer les utilisateurs, les rôles et les permissions."
        />
      </Helmet>

      <Navbar />

      <main className="mx-auto max-w-7xl space-y-12 px-4 py-10">
        <section className="rounded-[2rem] bg-[#111827] p-8 shadow-2xl">
          <div className="mb-8 border-b border-mainBlue/20 pb-6">
            <p className="text-sm uppercase tracking-[0.24em] text-mainBlue">Administration</p>
            <h1 className="mt-3 text-4xl font-bold">Panneau admin</h1>
            <p className="mt-4 max-w-3xl text-sm text-white/70">
              Gérez les comptes, attribuez des rôles et permissions, bloquez ou débloquez des utilisateurs et créez de nouveaux collaborateurs.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="space-y-8">
              <div className="rounded-3xl bg-[#0f172a] p-6">
                <h2 className="text-2xl font-semibold text-white">Créer un nouvel utilisateur</h2>
                <form className="mt-6 space-y-5" onSubmit={handleCreateUser}>
                  <div>
                    <label className="mb-2 block text-sm font-medium text-white/80">E-mail</label>
                    <input
                      type="email"
                      value={newUser.email}
                      onChange={(event) =>
                        setNewUser((current) => ({ ...current, email: event.target.value }))
                      }
                      className="w-full rounded-2xl border border-mainBlue/30 bg-[#111827] px-4 py-3 text-sm text-white outline-none focus:border-mainBlue"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-white/80">Rôle</label>
                    <select
                      value={newUser.role}
                      onChange={(event) =>
                        setNewUser((current) => ({ ...current, role: event.target.value }))
                      }
                      className="w-full rounded-2xl border border-mainBlue/30 bg-[#111827] px-4 py-3 text-sm text-white outline-none focus:border-mainBlue"
                    >
                      {availableRoles.map((role) => (
                        <option key={role} value={role}>
                          {role}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <p className="mb-3 text-sm font-medium text-white/80">Permissions</p>
                    <div className="flex flex-wrap gap-3">
                      {availablePermissions.map((permission) => (
                        <label
                          key={permission}
                          className="inline-flex items-center gap-2 rounded-full border border-mainBlue/30 bg-mainBlue/5 px-3 py-2 text-xs text-mainBlue"
                        >
                          <input
                            type="checkbox"
                            checked={newUser.permissions.includes(permission)}
                            onChange={() => togglePermission(permission)}
                            className="h-4 w-4 rounded border-mainBlue/40 bg-slate-900 text-mainBlue focus:ring-mainBlue"
                          />
                          {permission}
                        </label>
                      ))}
                    </div>
                  </div>

                  <div>
                    <button
                      type="submit"
                      className="rounded-2xl bg-mainBlue px-5 py-3 text-sm font-semibold text-mainDark transition hover:bg-mainBlue/90"
                    >
                      Créer l’utilisateur
                    </button>
                  </div>

                  {message && (
                    <p className="mt-4 rounded-2xl border border-mainBlue/40 bg-mainBlue/10 px-4 py-3 text-sm text-mainBlue">
                      {message}
                    </p>
                  )}
                </form>
              </div>

              <div className="rounded-3xl bg-[#0f172a] p-6">
                <h2 className="text-2xl font-semibold text-white">Instructions rapides</h2>
                <ul className="mt-4 list-disc space-y-3 pl-5 text-sm text-white/70">
                  <li>Attribuez un rôle dès qu’un nouvel éditeur arrive dans l’équipe.</li>
                  <li>Bloquez un compte en cas de problème de sécurité ou de départ temporaire.</li>
                  <li>Débloquez un compte dès que l’accès doit être rétabli.</li>
                  <li>Modifiez le rôle pour gérer les permissions et responsabilités.</li>
                </ul>
              </div>
            </div>

            <div className="space-y-6">
              <div className="rounded-3xl bg-[#0f172a] p-6">
                <h2 className="text-2xl font-semibold text-white">Utilisateurs actifs</h2>
                <div className="mt-5 space-y-4">
                  {activeUsers.map((user) => (
                    <div
                      key={user.id}
                      className="rounded-2xl border border-mainBlue/20 bg-[#111827] p-4"
                    >
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                          <p className="text-sm text-white/70">{user.email}</p>
                          <p className="mt-1 text-xs uppercase tracking-[0.2em] text-mainBlue">
                            {user.role}
                          </p>
                        </div>
                        <div className="flex items-center gap-3">
                          <select
                            value={user.role}
                            onChange={(event) => handleChangeRole(user.id, event.target.value)}
                            className="rounded-2xl border border-mainBlue/30 bg-[#0f172a] px-3 py-2 text-sm text-white outline-none"
                          >
                            {availableRoles.map((role) => (
                              <option key={role} value={role}>
                                {role}
                              </option>
                            ))}
                          </select>
                          <button
                            onClick={() => handleToggleStatus(user.id)}
                            className="rounded-2xl bg-red-500/20 px-4 py-2 text-xs font-semibold text-red-300 transition hover:bg-red-500/30"
                          >
                            Bloquer
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl bg-[#0f172a] p-6">
                <h2 className="text-2xl font-semibold text-white">Utilisateurs bloqués</h2>
                <div className="mt-5 space-y-4">
                  {blockedUsers.map((user) => (
                    <div
                      key={user.id}
                      className="rounded-2xl border border-mainBlue/20 bg-[#111827] p-4"
                    >
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                          <p className="text-sm text-white/70">{user.email}</p>
                          <p className="mt-1 text-xs uppercase tracking-[0.2em] text-mainBlue">
                            {user.role}
                          </p>
                        </div>
                        <button
                          onClick={() => handleToggleStatus(user.id)}
                          className="rounded-2xl bg-emerald-500/20 px-4 py-2 text-xs font-semibold text-emerald-300 transition hover:bg-emerald-500/30"
                        >
                          Débloquer
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

export default AdminPanel
