
"use client"
import { useEffect } from 'react';
import Button from './Button';
import Input from './input';

export default function OfertaDeSubasta(props) {
    return (
      <>
        <h1>Realizar nueva oferta</h1>
        <Input onChange={props.onChangeOferta} type={props.type}></Input>
        <Button onClick={props.onClickRealizarOferta} text={"ofertar"}></Button>
      </>
    );
  }
  