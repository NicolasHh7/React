import { Acomodacao,Cabecalho,Cima } from "../../components/CompInterface"

export default function Page(){
    return (
        <div>
          
           <Cima></Cima>
            <Cabecalho
            titulo="São Roque"
            preco="R$ 500"></Cabecalho>
            <hr />
            <Acomodacao></Acomodacao>
        </div>
    )
}