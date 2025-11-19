/*Clsx permite agregar condiciones a las funciones por ejemplo en el caso de que el id sea mayor a 5 que se pinte de color rojo */

"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Input from "@/components/input";
import Button from "@/components/Button";



export default function registro() {
    const router = useRouter();
    const [nombre,setNombre] = useState("");
    const [id,setId] = useState("");    



    function cambiarPagina(){
        router.push(`/subastas?nombre=${nombre}&id=${id}`)
    }

    return (
        <>
            <Input placeholder={"Ingresa tu nombre"} onChange={(event)=>setNombre(event.target.value)}></Input>
            <Input placeholder={"Ingresa tu id"} onChange={(event)=>setId(event.target.value)}></Input>
            {nombre.length<3? <p>El nombre es demasiado corto</p>:<Button onClick={cambiarPagina} text={"Ir a Subastas"}></Button>}
        </>
    );
}
