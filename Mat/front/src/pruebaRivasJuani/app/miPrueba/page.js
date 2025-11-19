"use client"

import Input from ".//Input.";
import Producto1 from "./Producto1";
import { useEffect } from "react";

export default function Prueba() {  
    const [productos, setProductos] = useState([])
    const [descripcion, setDescripcion] = useState("")
    const [title, setTitle] = useState("")
    const [check, setCheck] = useState(false)

    useEffect(() => {
        traerProductos()
    }, []);

    async function traerProductos() {
        let response = await fetch(`http://RUTA`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
            },
        })
        let data = await response.json()
        setProductos(data.productos)
    }

    function checked(event) {
        setCheck(event.target.checked)

    }

    async function crearProducto() {
        let response = await fetch(`http:/RUTA`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                body: JSON.stringify({
                    title: title,
                    descripcion: descripcion
                })
            },
        })
    }

return (
  <>
  <Input type="checkbox" onChange={checked} />
    {!check ? (
      <>
        <Title text="Lista de Productos" />

        {productos.map(
          (p, i) =>
            !check && (
              <Producto1
                key={i}
                title={p.title}
                descripcion={p.descripcion}
                onClick={a}
                text="Ver Precio"
              />
            )
        )}
      </>
    ) : (
      <Crear1
        onChange1={(event) => setTitle(event.target.value)}
        onChange2={(event) => setDescripcion(event.target.value)}
        onClick={crearProducto}
        text="Agregar Producto"
      />
    )}
  </>
)
}