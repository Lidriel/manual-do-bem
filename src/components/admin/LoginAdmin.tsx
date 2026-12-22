/** Boas-vindas exibidas acima do formulário de login do painel. */
export default function LoginAdmin() {
  return (
    <div className="admin-login-intro">
      <p className="admin-login-intro__sobretitulo">Painel administrativo</p>
      <h1 className="admin-login-intro__titulo">Entre para cuidar do conteúdo</h1>
      <p className="admin-login-intro__texto">
        Use seu e-mail e senha de equipe. Leitores não têm login: as respostas do Raio-X e o
        progresso ficam somente no aparelho de cada pessoa.
      </p>
    </div>
  )
}
