"use client"

import Crear from "@/components/Crear";
import Input from "@/components/Input";
import Productos from "@/components/Producto";
import Boton from "@/components/Boton";
import { useEffect, useState } from "react";

export default function practica() {
    const [prod, setProductos] = useState([])
    const [check, setCheck] = useState(false)
    const [nombre, setNombre] = useState(false)
    const [descripcion, setDescripcion] = useState(false)

    useEffect(() => { encontrarProductos() }, [])



    async function encontrarProductos() {
        let response = await fetch(`http://10.1.5.137:4000/productos`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
            },
        })
        let cosas = await response.json()
        setProductos(cosas.productos)
    }

    async function crearProducto() {
        let response = await fetch(`http://10.1.5.137:4000/crearProducto`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                body:JSON.stringify({
                    nombre:nombre,
                    descripcion:descripcion
                })
            },
        })
    }

    function checkbox(event) {
        setCheck(event.target.checked)
    }

    return (
        <>
            <h1>Productos</h1>
            <Input type={"checkbox"} onChange={checkbox}></Input>
            {prod.map((p, i) => !check && <Productos key={i} title={p.nombre} descrip={p.descripcion} onClick={a} text={"Ver Precio"}></Productos>)}
            {check && <Crear onChange1={(event) => setNombre(event.target.value)} onChange2={(event) => setDescripcion(event.target.value)} onClick={crearProducto} text={"Agregar Prodcuto"}></Crear>}
        </>
    );
}




