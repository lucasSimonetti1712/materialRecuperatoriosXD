
"use client"
import clsx from 'clsx';
import { useEffect } from 'react';
export default function Button(props) {
    return (
      <>
        <button onClick={props.onClick} value={props.value}>{props.text}</button>
      </>
    );
  }
  