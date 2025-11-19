"use client";
import { useSocket } from "@/hooks/useSocket";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useSearchParams } from "next/navigation";

export default function Prueba() {
    const { socket } = useSocket();
    const router = useRouter();
    const searchParams = useSearchParams();
    const [nombre, setNombre] = useState("")
    const [id, setId] = useState(null)

    
    return (
        <>
            <input onChange={(e) => setNombre(e.target.value)}></input>
            <input onChange={(e) => setId(e.target.value)}></input>
            {nombre.length > 3 ? <button onClick={() => router.push(`front\src\app\subastas?id=${id}&nombre=${nombre}`)}>Ir a subastas</button> : <p>nombre con menos de 3 caracteres</p>}
        </>
    );
}
