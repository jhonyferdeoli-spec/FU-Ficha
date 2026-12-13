//calcular atributos
//vida = nível + (valor do dado de vigor * 5) 
//mana = nível + (valor do dado de vontade * 5)

//defesa = dado de destreza
//defesa magica = dado de astúcia

const estados = {
    vida: {
        atual: 9,
        max: 10
    },
    mana: {
        atual: 9,
        max: 10
    },
    inve: {
        atual: 9,
        max: 10
    }
}

inicializar();

function inicializar() {
    const botoes = document.querySelectorAll(".botao-barra");

    botoes.forEach((botao) => 
        botao.addEventListener("click", () => btnAcao(botao))
    ); 

    const statList = Object.keys(estados);

    statList.forEach((stat) => attBarra(stat));
}


function btnAcao(botao) {
    const alvo = botao.dataset.alvo;
    const valor = Number(botao.value);     
    const stat = estados[alvo];

    if(stat.atual + valor < 0) {
        stat.atual = 0;
    } 
    else if (stat.atual + valor > stat.max) {
        stat.atual = stat.max;
    } 
    else stat.atual += valor;

    attBarra(alvo);
}

function attBarra(barraId) {
    const stat = estados[barraId];
    const atual =  stat.atual;
    const max = stat.max;
    const barraUi = document.getElementById(barraId + "-stat-ui");
    const barraAlvo = document.getElementById(barraId);

    let porcBarra = (atual / max) * 100;
    barraAlvo.style.width = porcBarra + "%";
    barraUi.textContent = atual + " / " + max;
}