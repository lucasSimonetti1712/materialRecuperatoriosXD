"use client"

import Producto from "@/components/Producto"
import {useEffect, useState} from "react"

export default function Prueba(){

    const [productos, setProductos] = useState([])
    const [checked, setCheck] = useState(false)
    const [nombre, setNombre] = useState("")
    const [descripcion, setDescription] = useState("")

    useEffect(()=>{
        fetchProducts()
    },[])

    async function fetchProducts(){
        let result = await fetch('http://10.1.5.137:4000/productos',{
            method: "GET",
            headers: {
                "Content-Type": "application/json"
            }
        })
        let response = await result.json()
        console.log(response)
        setProductos(response.productos)
        return response
    }

    async function post(producto){
        let result = await fetch('http://10.1.5.137:4000/crearProducto',{
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(producto)
        })
        let response = await result.json()
        return response
    }

    async function objeto(){
        let obj = {
            nombre: nombre,
            descripcion: descripcion
        }
        let response = await post(obj)
        alert("Pedido agregado")
        await fetchProducts()
        return response
    }

    return(
        <>
            {checked ? 
            <div>
                <input onChange={(event) => setNombre(event.target.value)} placeholder="nombre"></input>
                <input onChange={(event) => setDescription(event.target.value)} placeholder="descripcion"></input>
                <button onClick={objeto}> Agregar </button>
            </div> :
                <div>
                    {productos.map(element =>(
                        <Producto key={element.nombre} title={element.nombre} description={element.descripcion} text={"boton"}></Producto>
                    ))}
                </div>}
                    <input type="checkbox" onChange={(event) => setCheck(event.target.checked)}/> 
        </>
    )
}

