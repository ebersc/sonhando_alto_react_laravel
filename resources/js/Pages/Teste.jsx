import { Link } from "@inertiajs/react";

export default function Teste({ mensagem }) {
  return (
    <div style={{ padding: 40 }}>
      <h1>Inertia + React funcionando! 🎉</h1>
      <p>{mensagem}</p>
      <Link href={window.location.pathname === '/' ? '/hello' : '/'} style={{ color: 'blue' }}>
        {window.location.pathname === '/' ? 'Ir para Hello' : 'Voltar para Teste'}
      </Link>
    </div>
  );
}