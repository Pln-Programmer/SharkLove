import { useState } from "react";
import style from "./cadastro.module.css";
import Fundo from "../../assets/img/Login-e-Cadastro.png";
import Logo from "../../assets/img/Logo.png";
import X from "../../assets/img/x.png";
import Gmail from "../../assets/img/gmail.png";
import Instagram from "../../assets/img/instagram.png";
import Facebook from "../../assets/img/facebook.png";
import Footer from "../../components/Footer/index"

function Cadastro() {
  const [email, setEmail] = useState("")
  const [senha, setSenha] = useState("")
  const [confirmarSenha, setConfirmarSenha] = useState("")

  return (
    <>
      <img
        className={style.logo}
        src={Logo}
        alt="A imagem mostra um logotipo estilizado. Ele apresenta um tubarão desenhado em tons de azul e branco, com expressão firme e corpo curvado em torno de um coração, formado pela cauda e parte do corpo do animal. Abaixo do desenho, está escrito o nome SharkLove em letras escuras, modernas e sem serifa. O conjunto transmite a ideia de unir a força e imponência do tubarão a um conceito de carinho, proteção ou amor pelos tubarões."
      />
      <img
        className={style.fundo}
        src={Fundo}
        alt="A imagem mostra um cenário subaquático sereno. O fundo do mar é arenoso e claro, refletindo a luz do sol que atravessa a água cristalina. As ondas de luz criam padrões ondulados e brilhantes na areia branca, dando uma sensação de tranquilidade. A água é azul e transparente, variando em tons mais claros próximos ao fundo e mais escuros à medida que se aprofunda. Não há peixes ou outros elementos visíveis, apenas o ambiente marinho puro e calmo."
      />
      <div className={style.container}>
        <h1>Cadastro</h1>
        <div className={style.email}>
          <h2>Email</h2>
        <input 
        type="email"
        placeholder="Digite Aqui"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        />
        </div>
        <div className={style.senha}>
          <h2>Senha</h2>
        <input 
        type="password"
        placeholder="Digite Aqui"
        value={senha}
        onChange={(e) => setSenha(e.target.value)}
        />
        </div>
        <div className={style.confirmarSenha}>
          <h2>Confirmar Senha</h2>
        <input 
        type="password"
        placeholder="Digite Aqui"
        value={confirmarSenha}
        onChange={(e) => setConfirmarSenha(e.target.value)}
        />
        </div>
        <div className={style.icons}>
        <ul>
          <li><img src={Gmail} /></li>
          <li><img src={Facebook} /></li>
          <li><img src={Instagram} /></li>
          <li><img src={X} /></li>
        </ul>
        </div>
        <button>Cadastro</button>
        <p>Já tem uma conta? <span>Clique Aqui</span></p>
      </div>
      <Footer/>
    </>
  );
}

export default Cadastro;
