import Link from 'next/link'

/** Atalho para as configurações da conta, exibido acima dos controles de /admin/usuarios. */
export default function AtalhoContaAdmin() {
  return (
    <div className="admin-conta-atalho-topo">
      <Link
        href="/admin/usuarios/account"
        prefetch={false}
        className="admin-conta-atalho"
        aria-label="Configurações da conta"
        title="Configurações da conta"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          width="20"
          height="20"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="8" r="4" />
          <path d="M4 20c0-3.3 3.6-6 8-6s8 2.7 8 6" />
        </svg>
      </Link>
    </div>
  )
}
