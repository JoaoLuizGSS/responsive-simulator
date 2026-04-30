// A mesma lógica simples de antes, mas agora controlando um design robusto
function mudarTamanho(largura) {
    // Busca a moldura do dispositivo
    var frame = document.getElementById("moldura");
    
    // Altera a largura conforme o botão clicado
    frame.style.width = largura;
}