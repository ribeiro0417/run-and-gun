/* Decidi explicar o cógo pelos comentários */ 
let cnv = document.querySelector("canvas");
let ctx = cnv.getContext('2d');
ctx.imageSmoothingEnabled = false;

/* BACKGROUND IMG */ 
let background = new Image();
background.src = "assets/bg.png";

/* Pelo videos que assisti o modo mai fácil de trazer estilo pro jogo é 
usando imagem, mas algumas ficaram fora de proporção e falto animação */ 
/* JOGADOR IMG */ 
let jogador_img = new Image();
jogador_img.src = "assets/javascripto.png";

/*  JOGADOR ABAIXADO  */ 
let jogador_abaixado_img = new Image();
jogador_abaixado_img.src = "assets/javascripto_baixo.png";

let jogador_abaixado_atirando_img = new Image();
jogador_abaixado_atirando_img.src = "assets/javascripto_baixo_atr.png";

/* JOGADOR PULANDO */ 
let jogador_pulando_img = new Image();
jogador_pulando_img.src = "assets/jogador_pulando_img.png";

/* JOGADOR ANDANDO FRENTE */ 
let jogador_andando_frente_img = new Image();
jogador_andando_frente_img.src = "assets/andar_frente.png";

let jogador_andando_frente_atirando_img = new Image();
jogador_andando_frente_atirando_img.src = "assets/andar_frente_atr.png";

/* JOGADOR ANDANDO TRAS */ 
let jogador_andando_tras_atirando_img = new Image();
jogador_andando_tras_atirando_img.src = "assets/andar_tras_atr.png";

let jogador_andando_tras_img = new Image();
jogador_andando_tras_img.src = "assets/andar_tras.png";

/* JOGADOR MORTO */ 
let jogador_morto_img = new Image();
jogador_morto_img.src = "assets/jogador_morto_img.png";

/* JOGADOR ATIRANDO */ 
let jogador_atirando_frente_img = new Image();
jogador_atirando_frente_img.src = "assets/jogador_atirando_frente_img.png";

let jogador_atirando_tras_img = new Image();
jogador_atirando_tras_img.src = "assets/jogador_atirando_tras_img.png";

/* TIROS */ 

let tiro_img = new Image();
tiro_img.src = 'assets/bala.png'

let tiro_verde_img = new Image();
tiro_verde_img.src = 'assets/bala_verde.png'

let tiro_azul_img = new Image();
tiro_azul_img.src = 'assets/bala_azul.png'

let inimigo_terrestre_velocidade = 0
/*  INIMIGO */ 
let inimigo_ter_img = new Image();
inimigo_ter_img.src = 'assets/inimigo_terrestre.png'


/* MUNDO - renderiza a imagem do fundo de acordo com o canvas*/
let gameworld = {
    tipo: 'mundo',
    img: background,
    x: 0,
    y: 0,
    width: cnv.width,
    height: cnv.height
};
/* MUNDO - renderiza a imagem do fundo de acordo com o canvas*/
const GRAVIDADE = 0.6; 
const FORCA_PULO = -18; // valor do pulo é invertido por conta que o y no canvas cresce pra baixo
let chao = cnv.height * 0.84; // definindo o chão


/*  PLATAFORMA
o img v, é uma imagem vazia, ma percebi que era ó deixa o filltyle com rgb com transparencia total
 */ 

const plataforma_img_p = new Image();
plataforma_img_p.src = "assets/p_plataforma.png";

const plataforma_img_m = new Image();
plataforma_img_m.src = "assets/m_plataforma.png";

const plataforma_img_g = new Image();
plataforma_img_g.src = "assets/g_plataforma.png";
const plataforma_img_v = new Image();
plataforma_img_v.src = "assets/v_plataforma.png";

// Plataforma como classe

class Plataforma {
    constructor(x, y, taman) {
        if (taman === "p"){
            this.img = plataforma_img_p;
            this.width = 85;
            this.height = 40;
        } else if(taman === "m"){
            this.img = plataforma_img_m;
            this.width = 200;
            this.height = 40;
        }else if(taman === "g"){
            this.img = plataforma_img_g;
            this.width = 300;
            this.height = 40;
        }else if(taman === "v"){
            this.width = 374;
            this.height = 24;
            this.img = plataforma_img_v;
        }

        this.x = x;
        this.y = y; 
    }

    desenha() {
        ctx.drawImage(this.img, this.x, this.y, this.width, this.height);
        /* Com esse fill dá para ver a hit box da plataforma de verdade e não dá imagem!
        ctx.fillStyle = "red";
        ctx.fillRect(this.x, this.y,this.width, this.height);*/

    }
    
}


/* JOGADOR ---------------*/
class jogador {
    constructor(x, y, width, height){
        this.img =  jogador_img;
        this.x =  x;
        this.y =  y;
        this.width =  width;
        this.height =  height;
        this.alturaNormal = height; //porque ele se abaixa
        this.vidas =  4; // equlibrado
        this.velocidade =  12; // equlibrado
        this.vivo =  true; // condição da maior parte das funções no update
        this.invulneravel =  0; // vai servir pro buff e quando toma dano
        this.acertos =  0; // vai servir na super
        this.velY = 0; // serve pra mecanica da gravidade, pulo e pouso na plataforma
        this.noChao = false; // checa pra poder pular
        this.abaixado = false; // é importante na luta do boss
        this.puloAnterior = false;
        this.movimento = false;
    }

    centroX() { return this.x + this.width / 2; }
    centroY() { return this.y + this.height / 2; }

    // sem animação por enquan
    modo(atirando){
        if (this.movimento === false && atirando === false) this.img = jogador_img;
        else if (this.movimento === false && atirando === true) this.img = jogador_atirando_frente_img;

        else if (controles.esquerda() && atirando === true) this.img = jogador_andando_tras_atirando_img;
        else if (controles.direita() && atirando === true) this.img = jogador_andando_frente_atirando_img;
        else if (controles.esquerda() && atirando === false) this.img = jogador_andando_tras_img;
        else if (controles.direita() && atirando === false) this.img = jogador_andando_frente_img;

        else if (this.abaixado === true && atirando === false) this.img = jogador_abaixado_img;
        else if (this.abaixado === true && atirando === true) this.img = jogador_abaixado_atirando_img;
        else if (this.noChao === false) this.img = jogador_pulando_img;
        else if (this.noChao === true) this.img = jogador_img;

        else if (this.vivo === false) this.img = jogador_morto_img;
    }

    mover(morte) {
        if (morte === false){
            if (this.invulneravel > 0) this.invulneravel--;
            // Abaixar
            const querAbaixar = controles.abaixar() && this.noChao;
            if (querAbaixar && !this.abaixado) {
                this.abaixado = true;
                this.height = this.alturaNormal / 2;
                this.y += this.alturaNormal / 2;
            } else if (!querAbaixar && this.abaixado) {
                this.abaixado = false;
                this.y -= this.alturaNormal / 2;
                this.height = this.alturaNormal;
            }

            // Andar - não pode andar abaixado
            if (!this.abaixado) {
                if (controles.esquerda()) this.x -= this.velocidade, this.movimento = true;
                if (controles.direita())  this.x += this.velocidade, this.movimento = true;
            }

            // Pulo
            const apertouAgora = controles.pular() && !this.puloAnterior;
            if (apertouAgora && this.noChao && !this.abaixado) {
                this.velY = FORCA_PULO;
                this.noChao = false;
            }
            if (!controles.pular() && this.velY < -3) this.velY = -3;
            this.puloAnterior = controles.pular();
        }

        // gravidade - mecanica
        const peAntes = this.y + this.height;
        this.velY += GRAVIDADE;
        this.y += this.velY;
        const peAgora = this.y + this.height;
        this.noChao = false;

        // chão - mecanica
        if (this.y + this.height >= chao) {
            this.y = chao - this.height;
            this.velY = 0;
            this.noChao = true;
        } else {
            this.noChao = false;
        }

        //Plataformas lógica
        for (const plataforma of plataformas) {
            const emCimaDela = this.x + this.width > plataforma.x && this.x < plataforma.x + plataforma.width;
            const caindo = this.velY >= 0;
            const cruzouALinha = peAntes <= plataforma.y && peAgora >= plataforma.y;

            if (emCimaDela && caindo && cruzouALinha) {
                this.y = plataforma.y - this.height;
                this.velY = 0;
                this.noChao = true;
                break;
            }
        }
        this.x = Math.max(0, Math.min(this.x, gameworld.width - this.width));
    }

    desenha(morte) {
        //Bug de sumir quando morria
        if (morte === false && this.invulneravel > 0 && Math.floor(this.invulneravel / 5) % 2 === 0) return;
        if (morte === false){ctx.drawImage(this.img, this.x, this.y, this.width, this.height)}
        else if (morte === true){ctx.drawImage(this.img = jogador_morto_img, this.x, this.y, this.width = 160, this.height)}
    }

    tomarDano() {
    if (this.invulneravel > 0) return;
    this.vidas--;
    this.invulneravel = 60;
    if (this.vidas <= 0) this.vivo = false;
    }
};

/* MOVIMENTOS */
const teclas = {};

document.addEventListener("keydown", (evento) => {
  teclas[evento.code] = true;
  if (evento.code === "KeyE" && !evento.repeat) trocarTiro();
});
document.addEventListener("keyup", (evento) => { teclas[evento.code] = false; });

const controles = {
  esquerda: () => teclas["KeyA"] || teclas["ArrowLeft"],
  direita:  () => teclas["KeyD"] || teclas["ArrowRight"],
  pular:    () => teclas["KeyW"] || teclas["ArrowUp"],
  abaixar:  () => teclas["KeyS"] || teclas["ArrowDown"],
  dash:     () => teclas["KeyQ"] || teclas["ShiftLeft"] || teclas["ShiftRight"],
  super:    () => teclas["Space"],
};

/* MOUSE */

const mouse = { x: 0, y: 0, esquerdo: false, direito: false };

cnv.addEventListener("mousemove", (evento) => {
  const rect = cnv.getBoundingClientRect();
  mouse.x = (evento.clientX - rect.left) * (cnv.width / rect.width);
  mouse.y = (evento.clientY - rect.top) * (cnv.height / rect.height);
});

cnv.addEventListener("mousedown", (evento) => {
  if (evento.button === 0) mouse.esquerdo = true;
  if (evento.button === 2) mouse.direito = true; 
});

document.addEventListener("mouseup", (evento) => {
  if (evento.button === 0) mouse.esquerdo = false;
  if (evento.button === 2) mouse.direito = false;
});

cnv.addEventListener("contextmenu", (evento) => evento.preventDefault());

cnv.addEventListener("wheel", (evento) => {
  evento.preventDefault();
  trocarTiro();
}, { passive: false });
/*TIROS */
function random_critico (min, max) {
  min = Math.ceil(min);
  max = Math.floor(max);
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
let velocidade_tiro = 25;
let aumentar_t_recarga = 0;
class Tiro {
    constructor (x, y, alvoX, alvoY, velocidade, cor, img) {
        this.x = x;
        this.y = y;
        this.acertou = false;
        this.raio = 25;
        this.dano = 1; 
        this.cor = cor;

        if (cor_vez === 0){
            this.img = tiro_img;
            this.tamanhox = 150;
            this.tamanhoy = 70;
            this.dano = 1;

            
        } else if (cor_vez === 1){
            this.img = tiro_azul_img;
            this.tamanhox = 80;
            this.tamanhoy = 80;
            this.dano = 1;
        } else if (cor_vez === 2){
            this.img = tiro_verde_img;
            this.tamanhox = 90;
            this.tamanhoy = 90;
            this.dano = random_critico(1, 3);
        }

        //tiro chefão
        if (img === img_osso) {
            this.img = img_osso;
            this.tamanhox = 150;
            this.tamanhoy = 150;
            this.dano = 1;
        }
    
        // calculo de disparo
        const angulo = Math.atan2(alvoY - y, alvoX - x);
        this.vx = Math.cos(angulo) * velocidade;
        this.vy = Math.sin(angulo) * velocidade;

        
    }
    

    mover() {
        this.x += this.vx;
        this.y += this.vy;
    }

    foraDaTela() {
        return this.x < cam.x || this.x > cam.x + cnv.width ||
            this.y < cam.y || this.y > cam.y + cnv.height;
    }
/*
    desenha() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.raio, 0, Math.PI * 2);
        ctx.fillStyle = this.cor;
        ctx.fill();
    }*/

    desenha() {
        ctx.drawImage(this.img, this.x - this.raio, this.y - this.raio, this.tamanhox, this.tamanhoy)
    }
}

/*Prototipo de troca de tiros*/
const cor_select = ["green", "red", "blue"];
let cor_vez = 0;

function trocarTiro() {
  cor_vez = (cor_vez + 1) % cor_select.length;
}
/* CAMERA*/
let cam = {
    x: 0, 
    y: 0,
    width: cnv.width,
    height: cnv.height,
    left_edge: function() {
        return this.x + (this.width * 0.25);
    },
    right_edge: function() {
        return this.x + (this.width * 0.75);
    }

};

// seguindo o jogador - Bug não estav fluido
function atualizarCamera() {
    if (jogador_base.x < cam.left_edge()) {
        cam.x = jogador_base.x - cam.width * 0.25;
    }
    if (jogador_base.x + jogador_base.width > cam.right_edge()) {
        cam.x = jogador_base.x + jogador_base.width - cam.width * 0.75;
    }
    cam.x = Math.max(0, Math.min(cam.x, gameworld.width - cam.width));
    cam.y = Math.max(0, Math.min(cam.y, gameworld.height - cam.height));
}

/* CENTRALIZANDO A CAMERA */
cam.x = (gameworld.width - cam.width)/2;
cam.y = (gameworld.height - cam.height)/2;

/* Inimigos */

class InimigoTerrestre {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.width = 264;
        this.height = 220;
        this.dano = 1;
        this.vida = 8;
        this.velocidade = 5;
        this.vy = 0;
        this.img = inimigo_ter_img;
    }


    mover(alvo) {
        // gravidade do boneco, não vai subir plataforma - tirar aquele chão elevado do bg
        this.vy += GRAVIDADE;
        this.y += this.vy;
        if (this.y + this.height >= chao) {
            this.y = chao - this.height;
            this.vy = 0;
        }

        // persegue o jogador no eixo x
        const pos_x = alvo.centroX() - (this.x + this.width / 2);
        if (Math.abs(pos_x) > this.velocidade) {
            this.x += Math.sign(pos_x) * this.velocidade - inimigo_terrestre_velocidade;
        }
    }


    desenha() {
        ctx.drawImage(this.img, this.x, this.y, this.width, this.height);
        // barra de vida - tentar esilizar depois
        ctx.fillStyle = "red";
        ctx.fillRect(this.x, this.y - 8, this.width * (this.vida / 8), 4);
    }

}

/* -------------- CHEFÃO -------------- */
const img_chefao1 = new Image();
img_chefao1.src = "assets/chefao_modo1.png";
const img_chefao2 = new Image();
img_chefao2.src = "assets/chefao_modo2.png";
const img_osso = new Image();
img_osso.src = "assets/osso.png";

let tirosChefao = [];
let chefao;  


function faixaAtaque(area, arenaX) {
    if (area === "chao") return { x: arenaX, y: chao - 60,  width: cnv.width, height: 60 }; // faixa cão
    if (area === "meio") return { x: arenaX, y: chao - 200, width: cnv.width, height: 120 }; // faixa do meio
    return                      { x: arenaX, y: 0,          width: cnv.width, height: chao - 200 }; // faixa do topo
}

class Chefao {
    constructor() {
        this.modo = 1;
        this.estado = "dormindo";
        this.img = img_chefao1;
        this.width = 400;
        this.height = 400;
        this.x = gameworld.width - this.width - 40;
        this.y = chao - this.height;
        this.vida = 45;
        this.vidaMax = 45;
        this.velocidade = 3;
        this.recarga = 130;
        this.timer = 0;
        this.area = null;
        this.invulneravel = true; 
    }

    centroX() { return this.x + this.width / 2; }
    centroY() { return this.y + this.height / 2; }

    atualizar(alvo) {
        const arenaX = gameworld.width - cnv.width; 

        switch (this.estado) {
            //bug da arena
            case "dormindo":
                if (alvo.x > arenaX + 50) {   
                    this.estado = "acordando";
                    this.timer = 60;
                }
                break;

            case "acordando":
                this.timer--;
                if (this.timer <= 0) {
                    this.estado = "andando";
                    this.invulneravel = false;
                }
                break;

            case "andando": {
                const dx = alvo.centroX() - this.centroX();
                if (Math.abs(dx) > this.velocidade) this.x += Math.sign(dx) * this.velocidade;
                this.x = Math.max(arenaX, Math.min(this.x, gameworld.width - this.width));

                this.recarga--;
                if (this.recarga <= 0) {
                    this.atirar(alvo);
                    this.estado = "parado";
                    this.timer = 30; // por enquanto parece equlibrado
                    this.recarga = 150;
                }
                break;
            }

            case "parado":
                this.timer--;
                if (this.timer <= 0) this.estado = "andando";
                break;

            // ----- TRANSFORMAÇÃO -----
            case "transicao":
                this.timer--;
                if (this.timer <= 0) this.entrarModo2(arenaX);
                break;
            // tentar deixar mais dificil
            case "espera":
                this.timer--;
                if (this.timer <= 0) {
                    this.area = ["chao", "meio", "topo"][Math.floor(Math.random() * 3)];
                    this.estado = "aviso";
                    this.timer = 60;
                }
                break;

            case "aviso":
                this.timer--;
                if (this.timer <= 0) {
                    this.estado = "ataque";
                    this.timer = 20;
                }
                break;

            case "ataque":
                if (colidiu(alvo, faixaAtaque(this.area, arenaX))) alvo.tomarDano();
                this.timer--;
                if (this.timer <= 0) {
                    this.estado = "espera";
                    this.timer = 100;
                }
                break;
        }

        // se encostar na caveira fase 1  toma dano
        if ((this.estado === "andando" || this.estado === "parado") && colidiu(alvo, this)) {
            alvo.tomarDano();
        }
    }

    atirar(alvo) {
        tirosChefao.push(new Tiro(this.centroX(), this.y + this.height * 0.6,
        alvo.centroX(), alvo.centroY(), 5, "lime", img_osso));
    }

    levarDano(dano) {
        if (this.invulneravel) return;
        this.vida -= dano;
        if (this.vida > 0) return;

        if (this.modo === 1) {
            this.estado = "transicao";
            this.timer = 90;
            this.invulneravel = true;
        } else {
            this.estado = "morto";
        }
    }

    entrarModo2(arenaX) {
        this.modo = 2;
        this.img = img_chefao2;
        this.width = 620;
        this.height = 520;
        this.x = arenaX + cnv.width - this.width - 10;
        this.y = chao - this.height;
        this.vida = 100;
        this.vidaMax = 100;
        this.invulneravel = false;
        this.estado = "espera";
        this.timer = 100;
    }

    desenha() {
        if (this.estado === "morto") return;

        // treme ao acordar e ao se transformar
        let tremor = 0;
        if (this.estado === "acordando" || this.estado === "transicao") tremor = Math.random() * 6 - 3;
        ctx.drawImage(this.img, this.x + tremor, this.y, this.width, this.height);

        // teste com um tempo menor, mas ainda não está legal
        if (this.estado === "aviso" || this.estado === "ataque") {
            const faixa = faixaAtaque(this.area, gameworld.width - cnv.width);
            const alfa = this.estado === "aviso" ? 0.15 + 0.15 * Math.sin(this.timer * 0.5) : 0.6;
            ctx.fillStyle = "rgba(255, 0, 0, " + alfa + ")";
            ctx.fillRect(faixa.x, faixa.y, faixa.width, faixa.height);
        }
    }
}

/* REGRAS DO JOGO E MECANICAS */

let jogador_base = new jogador(100, chao - 94, 94, 134) 

/*Tiros*/
let tiros = [];
let recarga = 0;
const RECARGA_TIRO = 18;
let atirando = false;
/*Inimigos*/
let inimigos = [];
let tempoSpawn = 0;
let morte = false;
const INTERVALO_SPAWN = 120;

function gerarInimigo() {
    if(Math.random() < 0.5) {
        inimigos.push(new InimigoTerrestre (cam.x + cnv.width - 40, chao - 40))
    }
}

/*Colisões */
function colidiu(a, b) {
  return a.x < b.x + b.width && a.x + a.width > b.x &&
         a.y < b.y + b.height && a.y + a.height > b.y;
}

function tiroAcertou(tiro, alvo) {
  return tiro.x > alvo.x && tiro.x < alvo.x + alvo.width &&
         tiro.y > alvo.y && tiro.y < alvo.y + alvo.height;
}

const plataformas = [
    new Plataforma(260, -220 + chao ,'p'),
    new Plataforma(600, 300, 'p'),
    new Plataforma(761, 469, 'v'),
    new Plataforma(1400, 350, 'm'),
    new Plataforma(1950, 430, 'm'),
    new Plataforma(2400, 420,'g'),
    new Plataforma(3200, 360,'p'),  
    new Plataforma(3900, 400,'m'),
    new Plataforma(2900, 200,'m'),
    //new Plataforma(3900, 400,'g'),
];

/*HUD*/
const NOMES_TIRO = ["Normal", "Azul - deixa lento", "Verde - dano 1 a 3"];
const IMAGENS_TIRO = [tiro_img, tiro_azul_img, tiro_verde_img];

let vida_a = new Image();
vida_a.src = 'assets/vida_a.png'


let vida_m = new Image();
vida_m.src = 'assets/vida_m.png'
const CORACAO = [
];


function painel(x, y, largura, altura) {
    ctx.fillStyle = "rgba(0, 0, 0, 0.45)";   // fundo escuro para ler por cima do cenário
    ctx.beginPath();
    ctx.roundRect(x, y, largura, altura, 10);
    ctx.fill();
}

function desenharHUD() {
    ctx.save();
    ctx.textBaseline = "middle";
    ctx.textAlign = "left";
    painel(12, 12, 180, 100);

    // vidas
    if (jogador_base.vidas === 4) {
        ctx.drawImage(vida_a,25, 20, 22, 22);
        ctx.drawImage(vida_a,50, 20, 22, 22);
        ctx.drawImage(vida_a,75, 20, 22, 22);
        ctx.drawImage(vida_a,100, 20, 22, 22);

    } else if (jogador_base.vidas === 3) {
        ctx.drawImage(vida_a,25, 20, 22, 22);
        ctx.drawImage(vida_a,50, 20, 22, 22);
        ctx.drawImage(vida_a,75, 20, 22, 22);
        ctx.drawImage(vida_m,100, 20, 22, 22);

    } else if (jogador_base.vidas === 2) {
        ctx.drawImage(vida_a,25, 20, 22, 22);
        ctx.drawImage(vida_a,50, 20, 22, 22);
        ctx.drawImage(vida_m,75, 20, 22, 22);
        ctx.drawImage(vida_m,100, 20, 22, 22);

    } else if (jogador_base.vidas === 1) {
        ctx.drawImage(vida_a,25, 20, 22, 22);
        ctx.drawImage(vida_m,50, 20, 22, 22);
        ctx.drawImage(vida_m,75, 20, 22, 22);
        ctx.drawImage(vida_m,100, 20, 22, 22);

    } else if (jogador_base.vidas === 0) {
        ctx.drawImage(vida_m,25, 20, 22, 22);
        ctx.drawImage(vida_m,50, 20, 22, 22);
        ctx.drawImage(vida_m,75, 20, 22, 22);
        ctx.drawImage(vida_m,100, 20, 22, 22);

    }
    if (cor_vez === 0) ctx.drawImage(IMAGENS_TIRO[cor_vez], 20, 60, 34, 16);
    else ctx.drawImage(IMAGENS_TIRO[cor_vez], 26, 89, 22, 22);
    ctx.font = "bold 12px Arial";
    ctx.fillStyle = "white";
    ctx.fillText(NOMES_TIRO[cor_vez] + "  (E)", 60, 68);

    // Vida chefe no
    if (chefao.estado !== "dormindo" && chefao.estado !== "morto") {
        const xBarra = cnv.width / 2 - 160;
        painel(xBarra - 8, 14, 336, 38);

        ctx.font = "bold 11px Arial";
        ctx.fillStyle = "white";
        if (chefao.modo === 1) ctx.fillText("CHEFÃO", cnv.width / 2, 24);
        else ctx.fillText("CHEFÃO - FÚRIA", cnv.width / 2, 24);

        ctx.fillStyle = "rgba(255, 255, 255, 0.2)";
        ctx.fillRect(xBarra, 34, 320, 10);
        ctx.fillStyle = "#e53935";
        ctx.fillRect(xBarra, 34, 320 * (chefao.vida / chefao.vidaMax), 10);
    }

    ctx.restore();
}

/* ===== TELA FINAL (HTML) ===== */
const telaFinal = document.getElementById("tela-final");
const tituloFinal = document.getElementById("titulo-final");

function mostrarTelaFinal(tipo) {
    if (tipo === "vitoria") {
        tituloFinal.textContent = "VOCÊ VENCEU!";
        tituloFinal.className = "vitoria";
    } else {
        tituloFinal.textContent = "GAME OVER";
        tituloFinal.className = "derrota";
    }
    telaFinal.hidden = false;
}

function reiniciarJogo() {
    jogador_base = new jogador(100, chao - 94, 94, 134);
    tiros = [];
    tirosChefao = [];
    inimigos = [];
    recarga = 0;
    tempoSpawn = 0;
    morte = false;
    inimigo_terrestre_velocidade = 0;
    chefao = new Chefao();
    cam.x = 0;
    estrelasColetadas = 0;
    tempoInicio = null;
    tempoFinal = null;
    telaFinal.hidden = true;
}

document.getElementById("btn-jogar").addEventListener("click", reiniciarJogo);
document.getElementById("btn-menu").addEventListener("click", () => location.reload());
function loop () {
    window.requestAnimationFrame(loop);
    update();
    jogador_base.modo(atirando);
    render();
    

};

function update() {
    atirando = false;
    jogador_base.modo(atirando);
    jogador_base.mover(morte);
    if (jogador_base.vivo) {
        atirando = false;
        if (recarga > 0) recarga--, atirando = true, jogador_base.modo(atirando);
        if (cor_vez === 1 ){
            velocidade_tiro = 12
            aumentar_t_recarga = 5
        }
        if (cor_vez === 2 ){
            velocidade_tiro = 16
            aumentar_t_recarga = 9
        }
        if (cor_vez === 0 ){
            velocidade_tiro = 25
            aumentar_t_recarga = 0
        }
        if (mouse.esquerdo && recarga === 0) {
            tiros.push(new Tiro(jogador_base.centroX() + 20, jogador_base.centroY(),
                mouse.x + cam.x, mouse.y + cam.y, velocidade_tiro, cor_select[cor_vez], tiro_img));
            recarga = RECARGA_TIRO + aumentar_t_recarga;
        }
        jogador_base.modo(atirando);
    }
    jogador_base.modo(atirando);


    atualizarCamera();

    // bug da camera que não ficava travada no cenário da arenas
    const arenaX = gameworld.width - cnv.width;
    if (chefao.estado !== "dormindo") {
        cam.x = arenaX;
        jogador_base.x = Math.max(jogador_base.x, arenaX);
    }

    chefao.atualizar(jogador_base);

    // BUG o jogador pode ir correndo até o final antes de gerar o primeiro inimigo, mas por enquanto ainda é de boa
    if (chefao.estado === "dormindo" && morte === false) {
        tempoSpawn++;
        if (tempoSpawn >= INTERVALO_SPAWN) {
            gerarInimigo();
            tempoSpawn = 0;
        }
    }

    // Qunado o chefão acertar o jogador
    for (const tiroChefao of tirosChefao) {
        tiroChefao.mover();
        if (!tiroChefao.acertou && tiroAcertou(tiroChefao, jogador_base)) {
            jogador_base.tomarDano();
            tiroChefao.acertou = true;
        }
    }
    tirosChefao = tirosChefao.filter((tiroChefao) => !tiroChefao.foraDaTela() && !tiroChefao.acertou);

    // Movendo os vetores de acordo com o consstrutor
    for (const tiro of tiros) tiro.mover();
    for (const inimigo of inimigos) inimigo.mover(jogador_base);

    for (const tiro of tiros) {
        for (const inimigo of inimigos) {
            if (!tiro.acertou && tiroAcertou(tiro, inimigo)) {
                inimigo.vida -= tiro.dano;
                tiro.acertou = true;
                if (cor_vez === 1) {
                    inimigo_terrestre_velocidade = -3 /// controle de redução de velocidade do tiro azul
                }
                else if (cor_vez === 0 || cor_vez === 2) { 
                    inimigo_terrestre_velocidade = 0
                }
                jogador_base.acertos++;
            }
        }

        // mecanixca do boss tomar dano
        if (!tiro.acertou && chefao.estado !== "dormindo" && tiroAcertou(tiro, chefao)) {
            chefao.levarDano(tiro.dano);
            tiro.acertou = true;
            jogador_base.acertos++;
        }
    }
    tiros = tiros.filter((tiro) => !tiro.foraDaTela() && !tiro.acertou);
    inimigos = inimigos.filter((inimigo) => inimigo.vida > 0);

    if (jogador_base.vivo) {
        for (const inimigo of inimigos) {
            if (colidiu(jogador_base, inimigo)) jogador_base.tomarDano();
        }
    } 
    jogador_base.modo(atirando)
    if (jogador_base.vivo === false){
        morte = true;
    }
    if (telaFinal.hidden) {
        if (chefao.estado === "morto") mostrarTelaFinal("vitoria");
        else if (morte === true) mostrarTelaFinal("derrota");
    }
}



function render() {
    ctx.clearRect(0, 0, cnv.width, cnv.height);
    ctx.save();
    ctx.translate(-cam.x, -cam.y);

    ctx.drawImage(background, 0, 0, gameworld.width, gameworld.height);
    for (const plataforma of plataformas) plataforma.desenha();

    // tirar a imagem do chefão do bg e subir ele sem fundo deppois
    chefao.desenha();
    for (const tiroChefao of tirosChefao) tiroChefao.desenha();

    for (const inimigo of inimigos) inimigo.desenha();
    for (const tiro of tiros) tiro.desenha();
    jogador_base.desenha(morte);   // bug que não aparecia o jpgador morto

    ctx.restore();

    desenharHUD();
    desenharTelaFinal();
    

}

/* -------------- INÍCIO -------------- */
background.onload = () => {
    const escala = cnv.height / background.height;
    gameworld.width = background.width * escala;
    chefao = new Chefao();
    loop();
};