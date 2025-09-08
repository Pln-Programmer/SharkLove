import React from "react";
import style from "./home.module.css";
import Propaganda from "../../assets/img/propaganda.png";
import Footer from "../../components/Footer/index";
import Card from "../../components/Card/index";
import Header from "../../components/Header";

function Home() {
  return (
    <>
      <Header />
      <main>
        <div className={style.cardfilter}>
          <div className={style.inputpesquisa}>
            <form action="">
              <i class="bi bi-search"></i>
              <input
                type="text"
                name="buscar"
                id="buscar"
                placeholder="Digite o nome"
              />
            </form>
          </div>
        </div>
        <div className={style.propaganda}>
          <div className={style.imgpropaganda}>
            <img className={style.Propaganda} src={Propaganda} alt="" />
          </div>
        </div>
        <p className={style.tag}>Categorias</p>
        <div className={style.categorias}>
          <ul>
            <li className={style.tigre}>Tigre</li>
            <li>Branco</li>
            <li>Martelo</li>
            <li className={style.baleia}>Baleia</li>
          </ul>
        </div>
        <p className={style.adocao}>Adote seu Pet</p>
        <div className={style.tubarao}>
        <ul >
          <li>
            <Card
              imagem="https://files.passeidireto.com/68aa03b7-2b24-4e6b-8ddc-23630d87e6bf/bg9.png"
              nome="Tiphanny"
              genero="Fêmea"
              tipo="Branco"
              local="Praia do meio"
              dias="3 Dias"
            />
          </li>
          <li>
            <Card
              imagem="https://surfguru.space/2005/03/tubarao-branco-20053200.jpg"
              nome="Cleber"
              genero="Macho"
              tipo="Branco"
              local="Mar morto"
              dias="6 Dias"
            />
          </li>
        </ul>
        </div>
      </main>
      <Footer />
    </>
  );
}

export default Home;
