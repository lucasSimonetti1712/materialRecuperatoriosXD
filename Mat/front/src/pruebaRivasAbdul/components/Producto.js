"use client"

import Button from "./Button"
import Description from "./DescriptionPrueba"
import Title from "./Title"

export default function Producto(props){
    return (
        <>
            <Title text={props.title}></Title>
            <Description text={props.description}></Description>
            <Button onClick={props.onClick}>{props.text}</Button>
        </>
    )
}