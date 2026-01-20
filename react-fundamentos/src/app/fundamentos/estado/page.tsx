'use client' 
import {useState} from "react"
// Ele forçar o uso de Evento JS
// Se teve mundaça de estado.

// Mudança sem Estado
export default function Page(){
    let [numero,setNum] = useState(0)

    function incrementar() : void{
        setNum(numero++)
        console.log("Numero" + numero)
    }
     function decrementar() : void{
        setNum(numero--)
        console.log("Numero" + numero)
    }
    

    return(
        <div>
            <div className="meuTexto">Estados</div>
            <button 
                onClick={incrementar}
                className="bg-amber-300 p-2"
            > Clique aqui </button> <br/>
            <button 
                onClick={decrementar}
                className="bg-amber-300 p-2"
            > Clique aqui </button> <br/>
            
            <p>Numero: {numero}</p>
        </div>
    )
}
// POST CSS É UM PROCESSADOR DE CSS, E CONSEGUE ENTENDER CÓDIGOS QUE NÃO É DO CSS 
/*
 Diretiva @apply, faz a importação dos recursos como :
 
*/