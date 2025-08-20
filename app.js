let listaDeNumerosSorteados = [];
let numeroMaximo = 100;
let numeroSecreto = gerarNumeroAleatorio();
let tentativas = 1;
console.log(numeroSecreto)
console.log(listaDeNumerosSorteados);
function exibirTextoNaTela(tag, texto) {
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
    responsiveVoice.speak(texto, `Brazilian Portuguese Female`, {rate:1.2});
}
function exibirMensagemInicial(){
    exibirTextoNaTela(`h1`, `jogo do numero secreto`);
    exibirTextoNaTela(`p`, `escolha um numero entre 1 e ${numeroMaximo}`);
}

exibirMensagemInicial();

function verificarChute() {
    let chute = document.querySelector(`input`).value;
    if(chute == numeroSecreto){
        exibirTextoNaTela(`h1`, `Acertou!`);
        let palavraTentativa = tentativas > 1 ? `tentativas` : `tentativa`;
        let mensagemTentativas = `voce descobriu o numero secreto ${numeroSecreto} com ${tentativas} ${palavraTentativa}`;
        exibirTextoNaTela(`p`, mensagemTentativas);
        document.getElementById(`reiniciar`).removeAttribute(`disabled`);
    }else {
        exibirTextoNaTela(`h1`, `Você errou`);
        if (chute > numeroSecreto){
            exibirTextoNaTela(`p`, `o numero secreto é menor que ${chute}`);
        }else{
            exibirTextoNaTela(`p`, `o numero secreto é maior que ${chute}`);
        }
        tentativas++;
        limparCampo();
    }
}
function gerarNumeroAleatorio() {
   let numeroEscolhido = parseInt(Math.random() * numeroMaximo + 1);
   let quantidadeDeNumerosEscolhidos = listaDeNumerosSorteados.length;
   if (quantidadeDeNumerosEscolhidos == numeroMaximo){
    listaDeNumerosSorteados = [];
   }
   if(listaDeNumerosSorteados.includes(numeroEscolhido)){
    return gerarNumeroAleatorio();
   }else{
    listaDeNumerosSorteados.push(numeroEscolhido);
    console.log(listaDeNumerosSorteados);
    return numeroEscolhido;
   }
}
function limparCampo(){
    chute = document.querySelector(`input`);
    chute.value = ``;
}
function reiniciarJogo(){
    numeroSecreto = gerarNumeroAleatorio();
    limparCampo();
    tentativas = 1;
    exibirMensagemInicial();
    console.log(numeroSecreto);
    document.getElementById(`reiniciar`).setAttribute(`disabled`,true);
}