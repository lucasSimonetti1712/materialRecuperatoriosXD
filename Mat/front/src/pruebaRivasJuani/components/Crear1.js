"use client"

import Input from "./Input"

export default function Crear1(props){
    return(
        <>
            <Input placeholder={"titulo"} onChange={props.onChange1}></Input>
            <Input placeholder={"descripcion"} onChange={props.onChange2}></Input>
            <Boton onClick={props.onClick} text={props.text}></Boton>
        </>
    )
}