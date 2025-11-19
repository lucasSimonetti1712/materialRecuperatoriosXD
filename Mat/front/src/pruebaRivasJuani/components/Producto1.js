"use client"

import Buton from "./Boton";
import Title from "./Title";
import Descripcion from "./Descripcion";

export default function Producto1(props){
    return(
        <>
            <Title text={props.title}></Title>
            <Descripcion text={props.descripcion}></Descripcion>
            <Buton onclick={props.onClick} text={props.text}></Buton>

        </>
    )
}
 