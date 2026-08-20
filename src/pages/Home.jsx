import { useEffect, useState } from "react";
import lucas from "../imagens/lucas.jpg";

function Home() {
  const [texto, setTexto] = useState("");

  const textoCompleto =
    "Sou desenvolvedor Front-End e Back-End em formação.";

  useEffect(() => {
    let i = 0;

    const intervalo = setInterval(() => {
      setTexto(textoCompleto.slice(0, i + 1));
      i++;

      if (i >= textoCompleto.length) {
        clearInterval(intervalo);
      }
    }, 70);

    return () => clearInterval(intervalo);
  }, []);

  return (
    <main className="inicio">

      <h2>
        Olá, eu sou Lucas Fernandes
      </h2>

      <p>
        {texto}
        <span className="cursor">|</span>
      </p>

      <img
        src={lucas}
        alt="Lucas Fernandes"
        width="300"
      />

    </main>
  );
}

export default Home;