import React from "react";
import style from "./footer.module.css";


function Footer() {
  return (
  <>
    <footer>
        <div className={style.footer}>
        <p>SharkLove. Todos os direitos reservados {new Date().getFullYear()} &copy;</p>
        </div>
    </footer>
  </>
  )
}

export default Footer
