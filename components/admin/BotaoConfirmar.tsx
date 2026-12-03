"use client";

// Botão que pede confirmação antes de executar (RF21, RF23: excluir após confirmação).
export default function BotaoConfirmar({
  action,
  mensagem,
  children,
  className = "",
}: {
  action: () => Promise<void>;
  mensagem: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <form
      action={action}
      onSubmit={(e) => {
        if (!window.confirm(mensagem)) e.preventDefault();
      }}
    >
      <button type="submit" className={className}>
        {children}
      </button>
    </form>
  );
}
