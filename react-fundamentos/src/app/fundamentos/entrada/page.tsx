'use client'

import { useState } from "react"

export default function Entrada(){

    const [valor, setValor] = useState('')
    function alterarValor(e: any){
        console.log(e)
        setValor(e.target.value)
    }
    return (
        <div>
            <h1>Entrada de dados</h1>
            <input 
                type="text" 
                placeholder="Digite seu nome"
                className="campo-texto"
                //onChange={e => setValor(e.target.value)}
                onChange={alterarValor} // Sempre altera o value
                value={valor} 
            />
            <h4>Valor digitado: {valor}</h4>
        </div>
    )
}