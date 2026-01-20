import { Rodape, Content, Cabecalho } from "../components/CompInterface";
export default function Page(){
    return (
        <div>
            <Cabecalho
            titulo="AirBnb"
            subtitulo="Inicio"
            className="bg-amber-200"
            />
            <Content titulo="Inital-Page">
                <h1>Titulo</h1>
                <p> 
                    Lorem ipsum dolor, sit amet consectetur adipisicing elit. 
                    Id voluptates veritatis temporibus qui doloribus sint corporis quisquam? 
                    Libero error optio fuga? Animi, sequi reprehenderit! 
                    Odio totam nisi odit vero possimus.
                </p>
            </Content>
            <Rodape/>
        </div>
    )
}