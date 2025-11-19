import Input from "./Input";
import Boton from "./Boton";


export default function Crear(props){
    return(
        <>
            <Input placeholder={"nombre"} onChange={props.onChange1}></Input>
            <Input placeholder={"descripcion"} onChange={props.onChange2}></Input>
            <Boton onClick={props.onClick} text={props.text}></Boton>
        </>

    )
}