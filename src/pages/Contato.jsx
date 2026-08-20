import { useState } from "react"
import Button from "../components/Button"

function Contato() {
  const [mostrarEmail, setMostrarEmail] = useState(false)

  return (
    <section>
      <h2>Contato</h2>

      <p>
        Se quiser entrar em contato comigo ou conhecer meus projetos,
        acesse os links abaixo:
      </p>

      <div className="contatos">

        <Button onClick={() => setMostrarEmail(!mostrarEmail)}>
          E-mail
        </Button>

        {mostrarEmail && (
          <a href="mailto:lucasdermandes20@gmail.com">
            lucasdermandes20@gmail.com
          </a>
        )}
<br />
        <Button
          onClick={() =>
            window.open(
              "https://github.com/lucasdermandes-hub",
              "_blank"
            )
          }
        >
          GitHub
        </Button>

      </div>
    </section>
  )
}

export default Contato