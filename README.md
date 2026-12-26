# Impostor — Jogo de Palavras (PWA)

Aplicativo web instalável (**PWA**) que funciona **100% offline** no celular depois de aberto pela primeira vez.

## Link do aplicativo
**https://alexandretanaka-source.github.io/jogo-do-impostor/**

## Como instalar no celular

### Android (Chrome / Edge)
1. Abra o link acima no Chrome.
2. Toque no banner **Instalar** no topo do app (ou no menu **⋮ → Instalar aplicativo**).

### iPhone / iPad (Safari)
1. Abra o link acima no Safari.
2. Toque em **Compartilhar** (quadrado com seta para cima).
3. Escolha **Adicionar à Tela de Início** → **Adicionar**.

Pronto! O app aparecerá com o ícone **Impostor** na tela inicial, abrirá em tela cheia e funcionará mesmo sem internet.

## Recursos
- De 3 a 15 jogadores com nomes salvos automaticamente
- Escolha de 1 ou mais impostores (com opção de se conhecerem)
- **Dicas próximas da palavra:** 383 palavras únicas em 10 categorias, cada uma com sua própria dica para o impostor saber sobre o que falar (ex.: *Melancia → "É uma fruta grande e vermelha por dentro"*). Também é possível trocar para **Só categoria** ou **Sem dica**.
- **Votação secreta individual:** passem o celular para cada participante votar sem ninguém ver. No final, o app mostra a apuração em barras e a opção **Ver quem votou em quem**. Também há modo **Aberta** em grupo.
- **Palpite bônus do impostor:** antes de revelar a palavra, o impostor pode tentar adivinhá-la para ganhar `+1`, `+2` ou `+3 pts` extras (com validação automática ignorando acentos/maiúsculas ou em voz alta).
- **Quadro de pontuação e ranking individual:**
  - Tripulante: **+1 pt** por impostor que acertar na votação
  - Impostor: **+2 pts** se não receber nenhum voto (ileso) · **+1 pt** se escapar de ser o mais votado
  - Palpite bônus da palavra: **+1 / +2 / +3 pts extras**
- Palavras personalizadas com dica opcional após `|` (ex.: `Churrasco | carne na brasa`)
- Tema claro/escuro, cronômetro configurável, efeitos sonoros e Service Worker offline (`v2`)
