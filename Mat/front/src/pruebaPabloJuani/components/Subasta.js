
"use client"
import { useEffect } from 'react';

export default function Subasta(props) {
    return (
      <>
        <p>{props.producto}</p>
        <p>{props.precioActual}</p>
        {!props.mejorPostor?<p>No existe un mejor postor</p>:props.mejorPostor}
      </>
    );
  }
  