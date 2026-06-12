const historico = {
    1: "",
    2: "",
    3: "",
    4: ""
};

let sustentabilidade = 0;

/*
Função responsável por plantar
e verificar a rotação de culturas.
*/

function plantar(numero){

    const lote =
        document.getElementById(`lote${numero}`);

    const select =
        lote.querySelector(".cultura");

    const status =
        lote.querySelector(".status");

    const culturaAtual =
        select.value;

    if(culturaAtual === ""){
        alert("Escolha uma cultura.");
        return;
    }

    if(historico[numero] === culturaAtual){

        lote.classList.remove("fertil");
        lote.classList.add("infertil");

        status.textContent =
            "❌ Solo esgotado pela repetição.";

    }else{

        lote.classList.remove("infertil");
        lote.classList.add("fertil");

        status.textContent =
            "✅ Rotação correta. Solo produtivo.";

        sustentabilidade++;
    }

    historico[numero] = culturaAtual;

    atualizarPainel();
}

function atualizarPainel(){

    document.getElementById("pontuacao")
    .textContent =
    `🌿 Solo saudável: ${sustentabilidade}`;

}

/*
Mensagem dinâmica baseada no horário.
*/

window.onload = function(){

    const hora = new Date().getHours();

    if(hora < 12){
        alert(
            "Bom dia! Planeje uma agricultura sustentável."
        );
    }

    else if(hora < 18){
        alert(
            "Boa tarde! A rotação de culturas protege o solo."
        );
    }

    else{
        alert(
            "Boa noite! Produção e preservação caminham juntas."
        );
    }

};