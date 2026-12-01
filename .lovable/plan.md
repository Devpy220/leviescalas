# Aviso de descontinuação do LEVI Escalas (até 21/12/2026)

## O que o usuário verá
- **Até 21/12/2026 (inclusive):** ao abrir o LEVI, aparece um aviso grande na frente da tela, com destaque pulsando, dizendo:
  "O LEVI Escalas ficará online até 21/12/2026 e depois será descontinuado. Obrigado a todos os vocacionados e líderes."
  - Só some quando a pessoa tocar em **Entendi / Fechar**.
  - Depois de fechado, volta a aparecer uma vez por dia, até a data final.
  - Aparece no login, na página inicial, no painel e dentro dos departamentos.
  - O app continua funcionando normalmente.
- **A partir de 22/12/2026:** o LEVI mostra só uma tela de encerramento com a mesma mensagem; login, cadastros e alterações ficam bloqueados.
- Textos em português, inglês e espanhol, conforme o idioma escolhido.

## Avisos por WhatsApp e no app
- Publicar o comunicado pelo aviso de administrador já existente: aviso fixo no app para todos e WhatsApp apenas para quem aceitou receber (quem mandou SAIR não recebe).
- A partir de 22/12/2026, os envios automáticos (lembretes, apoio, limpeza de contas) param.

## Depois do encerramento
- Após 21/12, você pode pausar o servidor para não gastar créditos; os dados ficam guardados. Isso não acontece sozinho, só quando você pedir.

## Detalhes técnicos
- Constante única `SHUTDOWN_DATE = 2026-12-21T23:59:59-03:00` em `src/lib/shutdown.ts`, com `isShutdown()`.
- Componente `ShutdownNoticeDialog` montado no `App.tsx`: modal glassmorphism, borda/ícone com `animate-pulse` e anel de brilho via Tailwind (sem Framer Motion); dispensa guardada em localStorage por dia.
- `ShutdownScreen` substitui as rotas quando `isShutdown()` é verdadeiro.
- Edge functions de rotina (lembretes, suporte, cleanup-inactive-churches) retornam cedo após a data, via helper em `supabase/functions/_shared/shutdown.ts`.
- Chaves i18n novas em PT/EN/ES.
