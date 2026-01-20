export default function Page(){
    const user = [
        { id: 1, nome: "Jamilton", email: "j@gmail.com"},
        { id: 2, nome: "Nicolas", email: "n@gmail.com"},
        { id: 3, nome: "Divaldo", email: "d@gmail.com"}
    ]
    const lista = user.map(
        usuario => <li key={usuario.id}>
                        {usuario.nome}({usuario.email})
                   </li>
    )
    return(
        <ul>
            {lista}
        </ul>
    )
}