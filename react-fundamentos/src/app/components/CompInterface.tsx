import "../globals.css"
interface CabecalhoProps{
    titulo: string
    subtitulo: string
    className: string
}





export function Cima(){
    const list = ["All", "Gaming", "Hytale"]
    return(
        <div>
            <div className="bg-amber-400">
                <h2>YouTube</h2>
            </div>
            <div className="bg-blue-400">
                <div>{list[0]}</div>
                <div>{list[1]}</div>
                <div>{list[2]}</div>
            </div>
        </div>
    )
}
export function Acomodacao(){
    return (
        <div>
            <span>IMAGEM</span>
            <h1>SÃO ROQUE</h1>
        </div>
    )

}
export  default  function Page(){
 return (
    <div className="bg-amber-500">
        {Acomodacao()}
        <hr />
        <hr />
        {Acomodacao()}
        <hr />
        <hr />
    </div>
 )
}
export function Cabecalho(props: CabecalhoProps){
    const classe = props.className ?? ""
    return (
        <div className={"p-3" + classe}>
            <h1>Logo</h1>
            <p>{props.titulo}</p>
            <p>{props.subtitulo}</p>
        </div>
    )
}
export function Botao(){
    return( 
        <button>Aperte</button>
    )
}
export function Rodape(){
    return(
        <div>
            <p>@CopyRight</p>
        </div>
    )
}
export function Content(props: any){
    console.log(props)
    return(
        <div className="bg-amber-700">
            {props.titulo}
            {props.children}
        </div>
    )
}
export function Menu(){
    return(
        <div className="bg-gray-500">
            
        </div>
    )
}
