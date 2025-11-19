"use client";
import Button from "@/components/Button";
import Input from "@/components/input";
import { useSocket } from "@/hooks/useSocket";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useRouter } from "next/navigation";
import OfertaDeSubasta from "@/components/OfertaDeSubasta";
import Subasta from "@/components/Subasta";



export default function Prueba() {
    const router = useRouter();
    const { socket, isConnected } = useSocket();
    const searchParams = useSearchParams();
    const [datos, setDatos] = useState([]);
    const [oferta, setOferta] = useState();
    const [fin, setFin] = useState(false)
    const [conectado, setConecto] = useState(false)
    const [ofertas, setOfertas] = useState([])

    useEffect(() => {
        if (!socket) return;
        socket.emit("join_subasta", { alumnoId: searchParams.get("id") })
        socket.on("joined_OK_subasta", (data) => {
            console.log(data)
            setDatos(data.subasta)
            setConecto(true)
        })
        socket.on("nueva_oferta", (data) => {
            console.log(data)
            setOfertas((ofertas) => [...ofertas, {
                data
            }])
        })
        socket.on("subasta_finalizada", (data) => {
            console.log(data)
            setFin(true)
        })

    }, [socket]);

    function realizarOferta() {
        socket.emit("realizar_oferta", { usuario: searchParams.get("nombre"), monto: oferta })
    }

    return (
        <>
            {conectado && <p>Numero de sala:{searchParams.get("id")}</p>}
            <Subasta
                producto={datos.producto}
                precioActual={datos.precioActual}
                mejorPostor={datos.mejorPostor}>
            </Subasta>
            <OfertaDeSubasta type={"number"} onClickRealizarOferta={realizarOferta} onChangeOferta={(event) => setOferta(event.target.value)}></OfertaDeSubasta>
            {fin && <p>"La subasta ha finalizado! Por favor ingrese nuevo valor para comenzar otra."</p>}
            {!ofertas ? <p>No se encuentran las ofertas</p> : ofertas.map((o, i) => (
                <div key={i}>,
                    <p>postor:{o.mejorPostor}</p>,
                    <p>monto:{o.precioActual}</p>,
                    <p>timestamp:{o.timestamp}</p>
                </div>
            ))}
        </>
    );
}
