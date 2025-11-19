"use client";


export default function OfertaDeSubasta(props) {
    return (
        <>
            <h1>SUBASTA</h1>
           <input type="number" onChange={props.onChangeOferta}></input> 


           <button onClick={props.onClickRealizarOferta}>Ofertar</button>   

        </>


    );
}
