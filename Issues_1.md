# Issues - Run and Gun
**Labels de área:** `site`, `jogo`, `arte`, `docs`<br>
**Labels de habilidade:** `html`, `css`, `javascript`, `design`

---

## Milestone 1 - Site

### 1.1 Estrutura do projeto
**Labels:** `site`, `html`, `css`

#### Descrição
Criar a estrutura base de pastas e arquivos do projeto.

#### Tarefas
- [ ] Criar as pastas `css/`, `js/`, `assets/`
- [ ] Criar os arquivos `index.html`, `desenvolvedores.html` e `jogo.html`
- [ ] Criar o arquivo `css/style.css` e linkar em todas as páginas

---

### 1.2 Menu de navegação
**Labels:** `site`, `html`, `css`

#### Descrição
O menu deve aparecer em todas as páginas e levar para as 3 páginas do site. "navbar"

#### Tarefas
- [ ] Criar o menu com os links: Início, Desenvolvedores e Jogar
- [ ] Destacar a página atual no menu
- [ ] Deixar o menu responsivo

---

### 1.3 Página principal
**Labels:** `site`, `html`, `css`

#### Descrição
Página que fala sobre o jogo de forma detalhada.

#### Tarefas - Dá para usar o arquivo de conceito como base
- [ ] Apresentar o conceito e o objetivo do jogo
- [ ] Mostrar o jogador, os tipos de tiro e a super
- [ ] Mostrar os inimigos, os buffs e o chefão
- [ ] Adicionar imagens do jogo
- [ ] Botão que leva para a página do jogo

---

### 1.4 Página dos desenvolvedores
**Labels:** `site`, `html`, `css`

#### Descrição - Pedir as informações no grupo de wpp
Página com as informações de cada desenvolvedor.

#### Tarefas
- [ ] Nome, RA e e-mail
- [ ] Foto e redes (GitHub, LinkedIn) - Opcional

---

### 1.5 Página do jogo
**Labels:** `site`, `html`, `css`, `javascript`

#### Descrição
Página com o jogo embarcado e a explicação de como se joga.

#### Tarefas
- [ ] Adicionar o `canvas` do jogo
- [ ] Botão de início do jogo
- [ ] Botão de tela cheia
- [ ] Tabela com os comandos
- [ ] Explicar o objetivo do jogo

---

### 1.6 Estilo visual do site
**Labels:** `site`, `css`, `design`

#### Descrição
Definir o visual do site seguindo o tema do jogo.

#### Tarefas
- [ ] Definir cores e fontes
- [ ] Estilizar menu, textos, botões e cards

---

## Milestone 2 - Base do jogo

### 2.1 Organização do JS
**Labels:** `jogo`, `javascript`

#### Descrição
Separar o código do jogo em arquivos e classes para ficar organizado.

#### Tarefas
- [ ] Separar em arquivos: `game.js`, `player.js`, `enemy.js`, `boss.js`, `level.js`, `input.js`, `ui.js`
- [ ] Criar uma classe base para as entidades (posição, tamanho, vida, `update` e `draw`)
- [ ] Comentar as partes principais do código

---

### 2.2 Game loop e estados
**Labels:** `jogo`, `javascript`

#### Descrição
Criar o loop principal e os estados do jogo.

#### Tarefas
- [ ] Loop com `requestAnimationFrame` e delta time
- [ ] Estados: Menu, Jogando, Pausa, Game Over e Vitória
- [ ] Iniciar o jogo pelo botão de início
- [ ] Pausar com ESC

---

### 2.3 Controles
**Labels:** `jogo`, `javascript`

#### Descrição
Capturar as entradas do teclado e do mouse.

#### Tarefas
- [ ] W / ⬆ - Pular
- [ ] S / ↓ - Abaixar
- [ ] A / ← e D / → - Andar
- [ ] Q / SHIFT - Dash
- [ ] SPACE - Super
- [ ] Botão esquerdo - Atirar
- [ ] Botão direito - Mirar
- [ ] Scroll / E - Mudar o tiro
- [ ] Bloquear o menu do botão direito no canvas

---

### 2.4 Colisões
**Labels:** `jogo`, `javascript`

#### Descrição
Sistema de colisão usado por todas as entidades.

#### Tarefas
- [ ] Colisão entre retângulos (AABB)
- [ ] Colisão do jogador com chão e plataformas
- [ ] Colisão dos tiros com inimigos e com o jogador

---

## Milestone 3 - Jogador

### 3.1 Movimentação
**Labels:** `jogo`, `javascript`

#### Descrição
Movimentação básica do jogador com velocidade base de 100%.

#### Tarefas
- [ ] Andar para esquerda e direita
- [ ] Pular com gravidade
- [ ] Abaixar
- [ ] Dash sem recarga

---

### 3.2 Vidas e dano
**Labels:** `jogo`, `javascript`

#### Descrição
O jogador tem 4 vidas e perde uma cada vez que é atingido.

#### Tarefas
- [ ] Perder uma vida ao ser atingido
- [ ] Tempo curto de invulnerabilidade após tomar dano (piscar o sprite)
- [ ] Game Over ao perder as 4 vidas
- [ ] Morrer ao cair nas lacunas do chão

---

### 3.3 Tiros
**Labels:** `jogo`, `javascript`

#### Descrição
Três tipos de tiro que o jogador pode trocar.

#### Tarefas
- [ ] Tiro 1 - 1 de dano, alcance na tela toda e vai na direção do mouse
- [ ] Tiro 2 - 0,75 de dano, alcance infinito e busca o inimigo mais próximo
- [ ] Tiro 3 - 1,5 de dano, 45% de alcance da tela e três projéteis em cone
- [ ] Trocar o tiro com scroll ou E
- [ ] Mirar com o botão direito

---

### 3.4 Super
**Labels:** `jogo`, `javascript`, `design`

#### Descrição
Emite 3 pulsos ao redor do jogador que se propagam pela tela inteira.

#### Tarefas
- [ ] Carregar a super com 15 tiros que acertaram um inimigo
- [ ] 1º Pulso - 1 de dano e -25% na velocidade dos inimigos
- [ ] 2º Pulso - 2 de dano
- [ ] 3º Pulso - 3 de dano e atordoamento
- [ ] Efeito visual dos pulsos

---

## Milestone 4 - Cenário

### 4.1 Mapa da fase
**Labels:** `jogo`, `javascript`, `design`

#### Descrição
Montar a fase inicial com plataformas e lacunas no chão.

#### Tarefas
- [ ] Definir o mapa da fase (array ou tiles)
- [ ] Plataformas fixas
- [ ] Plataformas móveis
- [ ] Trechos com lacunas no chão
- [ ] Transição para a área do chefão

---

### 4.2 Câmera
**Labels:** `jogo`, `javascript`

#### Descrição
A câmera deve acompanhar a movimentação do jogador.

#### Tarefas
- [ ] Seguir o jogador na horizontal
- [ ] Limitar a câmera ao tamanho do mapa
- [ ] Fundo com efeito parallax

---

### 4.3 Estrelas
**Labels:** `jogo`, `javascript`

#### Descrição
Devem existir 3 estrelas no mapa para o jogador coletar antes do chefão.

#### Tarefas
- [ ] Posicionar as 3 estrelas no mapa
- [ ] Coletar ao encostar
- [ ] Mostrar a quantidade coletada no HUD

---

### 4.4 Buffs
**Labels:** `jogo`, `javascript`

#### Descrição
Buffs que podem surgir no caminho. Todos com 15 segundos de duração.

#### Tarefas
- [ ] +25% no dano de qualquer tiro
- [ ] Blindagem que impede a perda de uma vida
- [ ] +25% na velocidade de movimento
- [ ] +25% na velocidade de ataque
- [ ] Exibir a duração de cada buff e mostrar no HUD

---

## Milestone 5 - Inimigos

### 5.1 Inimigo terrestre
**Labels:** `jogo`, `javascript`

#### Descrição
Surge no começo da tela ou cai do céu e caminha na direção do jogador.

#### Tarefas
- [ ] Dano corpo a corpo
- [ ] 80% de velocidade de movimento
- [ ] 6 de vida

---

### 5.2 Inimigo voador
**Labels:** `jogo`, `javascript`

#### Descrição
Voa, dispara projéteis em direção ao jogador e o persegue enquanto estiver vivo.

#### Tarefas
- [ ] Velocidade do projétil de 60%
- [ ] Recarga dos disparos de 2,5 segundos
- [ ] 70% de velocidade de movimento
- [ ] 4 de vida

---

### 5.3 Inimigo imóvel
**Labels:** `jogo`, `javascript`

#### Descrição
Inimigo parado que alterna entre vulnerável e invulnerável antes de disparar.

#### Tarefas
- [ ] Invulnerável antes do disparo
- [ ] Velocidade do projétil de 60%
- [ ] Pode tomar dano por 3,5 segundos
- [ ] Recarga dos disparos de 4,5 segundos
- [ ] Invulnerável por 1 segundo
- [ ] 5 de vida

---

### 5.4 Surgimento dos inimigos
**Labels:** `jogo`, `javascript`

#### Descrição
Controlar onde e quando os inimigos aparecem na fase.

#### Tarefas
- [ ] Definir pontos de surgimento no mapa
- [ ] Surgir conforme o jogador avança
- [ ] Remover inimigos mortos ou fora da tela

---

## Milestone 6 - Chefão

### 6.1 Chefão - 1º modo
**Labels:** `jogo`, `javascript`

#### Descrição
Se move até o jogador, para, faz um disparo e depois volta a andar.

#### Tarefas
- [ ] 35 de vida
- [ ] Velocidade de movimento de 100%
- [ ] Recarga dos disparos de 2,5 segundos
- [ ] Parado por 0,5 segundo após o disparo
- [ ] Barra de vida do chefão

---

### 6.2 Chefão - 2º modo
**Labels:** `jogo`, `javascript`, `design`

#### Descrição
Fica do tamanho da tela, parado, e ataca uma das três áreas de forma aleatória.

#### Tarefas
- [ ] Transição do 1º para o 2º modo
- [ ] 70 de vida
- [ ] Recarga dos disparos de 3 segundos
- [ ] Aviso visual da área antes do ataque
- [ ] Ataque no chão - pisada que pega a tela inteira
- [ ] Ataque no meio - disparo que pega a tela inteira
- [ ] Ataque no topo - disparo que pega a tela inteira
- [ ] Vitória ao derrotar o chefão

---

## Milestone 7 - Interface do jogo

### 7.1 HUD
**Labels:** `jogo`, `javascript`, `design`

#### Descrição
Informações que ficam na tela durante o jogo.

#### Tarefas
- [ ] Vidas
- [ ] Barra da super
- [ ] Tiro selecionado
- [ ] Estrelas coletadas
- [ ] Cronômetro
- [ ] Buffs ativos

---

### 7.2 Telas do jogo
**Labels:** `jogo`, `javascript`, `design`

#### Descrição
Telas de início, pausa, game over e vitória.

#### Tarefas
- [ ] Tela inicial
- [ ] Tela de pausa
- [ ] Tela de Game Over com opção de reiniciar
- [ ] Tela de vitória com tempo e estrelas coletadas
- [ ] Salvar o melhor tempo (localStorage)

---

## Milestone 8 - Arte e som

### 8.1 Tema e sprites
**Labels:** `arte`, `design`

#### Descrição
Definir o tema da fase e os sprites do jogo.

#### Tarefas
- [ ] Definir o tema (caverna, floresta ou outro)
- [ ] Sprites do jogador (parado, andando, pulando, abaixado, dash, atirando)
- [ ] Sprites dos inimigos e do chefão
- [ ] Sprites dos tiros, estrelas e buffs
- [ ] Fundo e plataformas
- [ ] Anotar a fonte de cada sprite

---

### 8.2 Sons e música
**Labels:** `arte`, `design`, `javascript`

#### Descrição
Adicionar música e efeitos sonoros.

#### Tarefas
- [ ] Música da fase e do chefão
- [ ] Sons de tiro, dano, dash, super e coleta
- [ ] Botão para ligar e desligar o som
- [ ] Anotar a fonte de cada som

---

## Milestone 9 - Entrega

### 9.1 Referências
**Labels:** `docs`, `html`

#### Descrição
Seção de referências exigida pelo professor.

#### Tarefas
- [ ] Listar sprites e sons de terceiros
- [ ] Indicar se alguma parte seguiu tutorial e adicionar a referência
- [ ] Indicar e explicar onde foi usado ChatGPT ou outra IA

---

### 9.2 Testes e balanceamento
**Labels:** `jogo`, `javascript`

#### Descrição
Jogar a fase completa e ajustar o que for preciso.

#### Tarefas
- [ ] Testar a fase do começo ao fim
- [ ] Ajustar dano, vida e velocidade
- [ ] Corrigir bugs encontrados
- [ ] Testar em Chrome, Firefox e Edge

---

### 9.3 Publicação
**Labels:** `docs`

#### Descrição
Publicar o site no GitHub Pages.

#### Tarefas
- [ ] Ativar o GitHub Pages no repositório
- [ ] Conferir se os caminhos dos arquivos funcionam online
- [ ] Atualizar o README com o link do jogo
