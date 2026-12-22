/** Marca do painel: letra "B" quadrada em preto e branco, como na barra lateral pública. */
export function IconeAdmin() {
  return (
    <span aria-hidden="true" className="admin-icone">
      B
    </span>
  )
}

/** Logotipo exibido no login e em telas de acesso do Payload. */
export default function LogoAdmin() {
  return (
    <span className="admin-marca">
      <span aria-hidden="true" className="admin-marca__letra">
        B
      </span>
      <span className="admin-marca__texto">
        <span className="admin-marca__nome">Manual do BEM</span>
        <span className="admin-marca__assinatura">Painel administrativo</span>
      </span>
    </span>
  )
}
