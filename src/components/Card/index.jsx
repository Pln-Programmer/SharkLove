import React from "react";
import style from "./card.module.css"

function Card({imagem, nome, genero,tipo , local, dias}){
    return(
        <>
        <div className={style.container}>
            <img className={style.img} src={imagem}/>
            <p className={style.nome}>Nome: {nome}</p>
            <p  className={style.genero}>Gênero: {genero}</p>
            <p>Tipo: {tipo}</p>
            <ul>
                <li className={style.local}><i class="bi bi-geo-alt"></i> {local}</li>
                <li className={style.dias}><i class="bi bi-calendar-date"></i> {dias}</li>
            </ul>
        </div>
        </>
    )
}
export default Card