"use client";
import { useSocket } from "@/hooks/useSocket";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useSearchParams } from "next/navigation";
import OfertaDeSubasta from "@/components/OfertaDeSubasta";

export default function Prueba() {
    const { socket } = useSocket();
    const router = useRouter();
    const searchParams = useSearchParams();
    const [nombre, setNombre] = useState("")
    const [id, setId] = useState()
    const [oferta, setOferta] = useState()
    const [subasta, setSubasta] = useState({})
    const [historial, setHistorial] = useState([])
    const [ofertaFinal, setOfertaFinal] = useState()


    useEffect(() => {
        if (!searchParams) return;

        setNombre(searchParams.get("nombre"));
        setId(searchParams.get("id"));
    }, [searchParams]);


    useEffect(() => {
        if (!socket || !id) return;       
        socket.emit("join_subasta", { alumnoId: id })
            alert(`Número de sala: ${id}`)
        
        socket.on("joined_OK_subasta", (data) => {
            setSubasta(data);
        });

        socket.on("nueva_oferta", (data) => {
            setSubasta(data)

            setHistorial((prev) => [
                {
                    monto: data.precioActual,
                    postor: data.mejorPostor,
                    timestamp: data.timestamp
                },
                ...prev
            ]);

        })

        socket.on("subasta_finalizada", (data) => {
            alert("subasta finalizada");
            setSubasta(data);
            setHistorial([]);
        })

        return () => {
            socket.off("joined_OK_subasta");
            socket.off("nueva_oferta");
            socket.off("subasta_finalizada");
        };

    }, [socket, id]);


    function mandar() {
        const montoNum = Number(oferta)

        if (montoNum < subasta.precioActual) {
            alert("oferta es menor al precio actual")
        } else if (!subasta) {
            alert("no hay subasta activa")
            return;
        } else {
            setOfertaFinal(montoNum)
            socket.emit("realizar_oferta", { usuario: nombre, monto: ofertaFinal })
        }
    }

    return (
        <>
            <OfertaDeSubasta onClickRealizarOferta={mandar} onChangeOferta={(e) => setOferta(e.target.value)} />

            <Subasta producto={subasta.producto} mejorPostor={subasta.mejorPostor} precioActual={subasta.precioActual}></Subasta>

            {historial.slice(-5).map((oferta, i) => (
                <div key={i}>
                    <p>{oferta.postor}</p>
                    <p>{oferta.monto}</p>
                    <p>{oferta.timestamp}</p>
                </div>
            ))}
        </>
    );
}

