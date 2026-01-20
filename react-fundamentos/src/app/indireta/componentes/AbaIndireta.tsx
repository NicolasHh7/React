'use client'

interface AbaProps {
    atualizar(nome: string): void
}

export default function AbaIndireta(props: AbaProps) {
    return (
        <div>
            <button onClick={() => props.atualizar("Conversar")}>
                Conversar
            </button>

            <button onClick={() => props.atualizar("Atualizações")}>
                Atualizações
            </button>

            <button onClick={() => props.atualizar("Chamadas")}>
                Chamadas
            </button>
        </div>
    );
}
