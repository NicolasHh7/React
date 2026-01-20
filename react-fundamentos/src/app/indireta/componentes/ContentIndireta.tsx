'use client'

import { useState } from "react";
import AbaIndireta from "./AbaIndireta";

export default function ContentIndireta() {
    const [texto, setTexto] = useState("");

    function atualizar(nome: string) {
        setTexto(nome);
    }

    return (
        <div>
            <AbaIndireta atualizar={atualizar} />
            <p>{texto}</p>
        </div>
    );
}