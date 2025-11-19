"use client";


export default function Subasta(props) {
    return (
        <>
            <p>{props.producto}</p>
            <p>{props.precioActual}</p>

            {props.mejorPostor ? <p>{props.mejorPostor}</p> : <p>No hay mejor postor</p>}        
        
        </>


    );
}
