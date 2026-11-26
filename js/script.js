const sonic = document.getElementById('sonic');
const bola = document.getElementById('bola');
const placar = document.getElementById('pontos');
const telaGameOver = document.getElementById('gameover');

const chao = 70;
let sonicX = 100;
let sonicY = chao;
let velocidadePulo = 0;
let pulando = false;

let bolaX = 800;
let pontos = 0;
let jogoRodando = true;

let indoEsquerda = false;
let indoDireita = false;

document.addEventListener('keydown', (evento) => {
    if (evento.key === 'ArrowLeft') indoEsquerda = true;
    if (evento.key === 'ArrowRight') indoDireita = true;
    if (evento.key === 'ArrowUp' && !pulando) {
        velocidadePulo = 15;
        pulando = true;
    }
});

document.addEventListener('keyup', (evento) => {
    if (evento.key === 'ArrowLeft') indoEsquerda = false;
    if (evento.key === 'ArrowRight') indoDireita = false;
});

function atualizarJogo() {
    if (!jogoRodando) return;

    if (indoEsquerda && sonicX > 0) {
        sonicX -= 6;
        sonic.style.transform = 'scaleX(-1)';
    }
    if (indoDireita && sonicX < 710) {
        sonicX += 6;
        sonic.style.transform = 'scaleX(1)';
    }

    if (pulando) {
        sonicY += velocidadePulo;
        velocidadePulo -= 0.8;

        if (sonicY <= chao) {
            sonicY = chao;
            pulando = false;
        }
    }

    sonic.style.left = sonicX + 'px';
    sonic.style.bottom = sonicY + 'px';

    bolaX -= 6;
    if (bolaX < -40) {
        bolaX = 800;
        pontos++;
        placar.innerText = pontos;
    }
    bola.style.left = bolaX + 'px';

    const rectSonic = sonic.getBoundingClientRect();
    const rectBola = bola.getBoundingClientRect();

if (
        rectSonic.right - 35 > rectBola.left &&
        rectSonic.left + 35 < rectBola.right &&
        rectSonic.bottom - 25 > rectBola.top &&
        rectSonic.top + 35 < rectBola.bottom
    ) {
        jogoRodando = false;
        telaGameOver.style.display = 'flex';
        return;
    }

    requestAnimationFrame(atualizarJogo);
}

function reiniciar() {
    sonicX = 100;
    sonicY = chao;
    pulando = false;
    bolaX = 800;
    pontos = 0;
    placar.innerText = '0';
    sonic.style.transform = 'scaleX(1)';
    telaGameOver.style.display = 'none';
    jogoRodando = true;
    atualizarJogo();
}

atualizarJogo();