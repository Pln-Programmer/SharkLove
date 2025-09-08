import React from "react";
import style from "./header.module.css";
import Logo from "../../assets/img/Logo.png";

function Header() {
  return (
    <>
      <header>
        <div className={style.header}>
          <bottom className={style.menu}><i class="bi bi-list"></i></bottom>
          <img
            className={style.logo}
            src={Logo}
            alt="Logotipo com a ilustração de um tubarão azul e cinza, desenhado em curva. A cauda forma metade de um coração. Abaixo, o texto “SharkLove”: “Shark” em preto e “Love” em azul claro."
          />
          <bottom className={style.perfil}><i class="bi bi-person-circle"></i></bottom>
        </div>
      </header>
    </>
  );
}

export default Header;
