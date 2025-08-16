# Deal Tic Tac Toe

Este projeto é uma implementação do clássico Jogo da Velha (Tic Tac Toe) utilizando React puro (JavaScript), com foco em boas práticas de organização, UX e separação de responsabilidades.

## Visão Geral

- **Temporizador por jogada:** Cada jogador tem 5 segundos para realizar sua jogada.
- **Placar acumulado:** Exibe a pontuação de cada jogador e empates.
- **Personalização de cores:** Menu flutuante permite escolher as cores dos jogadores.
- **Interface responsiva:** Layout adaptável para diferentes tamanhos de tela.
- **Código limpo e organizado:** Separação clara entre lógica, apresentação e contexto.

## Como rodar o projeto

1. **Clone o repositório:**
    ```sh
    git clone https://github.com/seu-usuario/deal-tic-tac-toe.git
    cd deal-tic-tac-toe
    ```
1. **Instale as dependencias**
    ```sh
    yarn install
    # ou
    npm install
    ```
1. **Inicie o servidor de desenvolvimento:**
    ```sh
    yarn dev
    # ou
    npm run dev
    ```
1. **Acesse no navegador**
    ```
    http://localhost:5173
    ```

## Biblioteca de Estilo Utilizada
- Tailwind CSS: Utilizada para estilização rápida, responsiva e consistente dos componentes. A integração é feita via plugin @tailwindcss/vite.

## Arquitetura e Organização
```
src/
  components/         # Componentes reutilizáveis e seções da interface
    board/            # Componentes relacionados ao tabuleiro
    color-select/     # Menu e seletor de cores
    score-section/    # Placar e pontuação
  constants/          # Constantes globais (cores, jogadores)
  contexts/           # Contexto global para gerenciamento de estado
  helpers/            # Funções utilitárias (lógica do jogo)
  hooks/              # Hooks customizados (useGame, useCountdown)
  App.jsx             # Composição principal da aplicação
  main.jsx            # Ponto de entrada
  index.css           # Importação do Tailwind CSS
```

Gerenciamento de Estado
- Context API: Utilizada para armazenar e compartilhar as cores dos jogadores e o placar.
- Hooks customizados:
  - useGame: Gerencia o estado do tabuleiro, alternância de jogadores e lógica de vitória/empate.
  - useCountdown: Controla o temporizador de cada jogada.

Separação de Responsabilidades

- Lógica isolada: Funções como computeBoard ficam fora dos componentes.
- Componentes puros: Foco em componentes funcionais e reutilizáveis.
