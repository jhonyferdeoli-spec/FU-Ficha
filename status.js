const paineis =  document.querySelectorAll(".painel-barra");

paineis.forEach((painel) => {   
    const botoes = painel.querySelectorAll(".botao-barra");
    const barra = painel.querySelector(".barra-cheia");
    const barraUi = painel.querySelector(".stat-ui");

    let max = Number(barra.dataset.max);
    let atual = Number(barra.dataset.atual);

    botoes.forEach((botao) => 
        botao.addEventListener("click", () => {
                let valor = Number(botao.value);

                if(atual + valor < 0) {
                    atual = 0;
                } 
                else if (atual + valor > max) {
                    atual = max;
                } 
                else atual += valor;

                attBarra(barraUi, barra, max, atual);
            }
        )
    );

    attBarra(barraUi, barra, max, atual);
});

function attBarra(barraUi, barra, max, atual) {
    let porcBarra = (atual / max) * 100;
    barra.style.width = porcBarra + "%";

    barraUi.textContent = atual + " / " + max;
}