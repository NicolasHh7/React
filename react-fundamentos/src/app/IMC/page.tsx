'use client'

import { useState } from "react"
export default function IMC(){
    const [kg, setKG ] = useState('0') 
    const [m, setM ] = useState('0')
    const [result, setResult] = useState('')
    function calcular(){
        const kilos = parseFloat(kg)
        const metros = parseFloat(m)
        const imc = kilos / (metros * metros)
        if(imc <= 18){
            setResult("ABAIXO DO PESO")
        }else if(imc>18 && imc < 25){
            setResult("PESO NORMAL")
        }else{
            setResult("SOBREPESO")
        }
    }
    function aLterarValorKG(e: any){
        setKG(e.target.kg)
    }
    function aLterarValorM(e: any){
        setM(e.target.m)
    }
    return (
        <div>
            <h1>Cálculo IMC</h1>
            <label >Digite seu peso</label>
                <input 
                    type="number"
                    className="campo-texto"
                    onChange={aLterarValorKG}
                    value={kg}
                 />kg
            <label >Digite sua altura</label>
                <input 
                    type="number"
                    className="campo-texto"
                    onChange={aLterarValorM}
                    value={m}
                />m
            <div>
                <button onClick={calcular}>Calcular</button>
                <span>Resultado: {result} </span>
            </div>
        </div>
    ) 
}