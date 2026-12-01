### Conceito
Um jogo 2D de correr e atirar, como Cuphead, com uma fase inicial em que inimigos aparecem no caminho e uma luta final contra o chefão da fase.

### Objetivo
Concluir a 1ª fase no menor tempo possível, coletar as estrelas e vencer o chefão.

### Tema
Ainda não definido, mas pode ser uma caverna, uma floresta ou algo assim.

### Cenário
O cenário deve conter elementos com os quais o jogador interaja (plataformas fixas ou móveis) e trechos com lacunas no chão, além de acompanhar a movimentação do jogador. Devem existir 3 estrelas no mapa para o jogador coletar antes de chegar à fase final. Buffs podem surgir no caminho.

### Jogador - apenas um jogador
Controles básicos:
- W ou ↑ - Pular
- S ou ↓ - Abaixar
- A ou ← - Esquerda
- D ou → - Direita
- Q ou SHIFT - Avanço (dash)
- SPACE - Super
- Botão esquerdo do mouse - Atirar
- Botão direito do mouse - Mirar
- Rolagem do mouse (scroll) ou E - Mudar o tiro

O jogador tem 4 vidas. Cada vez que é atingido, perde uma vida, e a super enche de acordo com a quantidade de tiros que acertaram algum inimigo.

**O dash não tem recarga.** <br>
**A super é carregada com 15 tiros que acertem um inimigo.**<br>
**Velocidade base de 100%.**

Três tipos de tiro:
- Tiro com 1 de dano, com alcance na tela toda, que vai na direção do mouse.
- Tiro com 0,75 de dano, com alcance infinito, que busca o inimigo mais próximo.
- Tiro com 1,5 de dano, com 45% de alcance da tela, que dispara três projéteis em formato de cone.
- Super: emite 3 pulsos ao redor do jogador, que se propagam pela tela inteira.
    - 1º Pulso | 1 de dano | -25% na velocidade de movimento dos inimigos
    - 2º Pulso | 2 de dano |
    - 3º Pulso | 3 de dano | Atordoamento


### Buffs - Quando estiver bem avançado e se der tempo
- Aumento de 25% no dano de qualquer tiro
- Blindagem que impede a perda de uma vida quando o jogador é atingido
- Aumento de 25% na velocidade de movimento
- Aumento de 25% na velocidade de ataque


### Inimigos

1. Inimigo terrestre que pode surgir no começo da tela ou cair do céu e caminha na direção do jogador.
    - Dano corpo a corpo
    - 80% de velocidade de movimento
    - 6 de vida
2. Inimigo que voa, dispara projéteis em direção ao jogador e o persegue enquanto estiver vivo.
    - Velocidade do projétil: 60%
    - Recarga dos disparos: 2,5 segundos
    - 70% de velocidade de movimento
    - 4 de vida
3. Inimigo imóvel, mas que fica invulnerável antes de disparar.
    - Velocidade do projétil: 60%
    - Tempo em que pode tomar dano: 3,5 segundos
    - Recarga dos disparos: 4,5 segundos
    - Tempo invulnerável: 1 segundo
    - 5 de vida

### Chefão

O chefão tem dois modos.
- 1º modo - Se move até o jogador, para, faz um disparo e depois volta a andar.
    - 35 de vida
    - Velocidade de movimento de 100%
    - Recarga dos disparos: 2,5 segundos
    - Tempo parado após o disparo: 0,5 segundo

- 2º modo - Fica do tamanho da tela, mas permanece parado. Divide a tela em três áreas de ataque e seleciona aleatoriamente uma delas para atacar.
    - 70 de vida
    - Recarga dos disparos: 3 segundos
    - Ataques
        - No chão - Uma pisada que pega a tela inteira
        - No meio - Um disparo que pega a tela inteira
        - No topo - Um disparo que pega a tela inteira
