function carregarLutadores(){
  console.log("Função carregarLutadores ainda não criada.");
}

function selecionaImagem(tipo, id){
  const listaBotoes = document.querySelectorAll(".bt-"+tipo);
  for (botao of listaBotoes){
    botao.classList.remove(tipo+"-selecionado");
  }
  
  const botaoSelecionado = document.getElementById(tipo+"-"+id);
  botaoSelecionado.classList.add(tipo+"-selecionado");

  if (tipo == "fundo"){
    imagem = document.querySelector(".card-img");
    imagem.style.backgroundImage = "url('../img/cards_background/"+id+".jpeg')";
  }else if (tipo == "lutador"){
    imagem = document.querySelector("#img-lutador");
    imagem.src = "img/lutadores/lutador"+id+".png";
  }
}


// function iniciarLuta(){
//     lutador1 = document.querySelector("#lutador1").value;
//     lutador2 = document.querySelector("#lutador2").value;

//     document.querySelector("#placar-nome1").textContent = lutador1;
//     document.querySelector("#placar-nome2").textContent = lutador2;

//     registro = simularLuta();

//     for(evento of registro){
//         console.log(evento);
//     }
// }

// function simularLuta(){
//     xEvento = 12;
//     xLutador1 = 50;
//     xLutador2 = 50;

//     let registro = []
//     for(let i=0; i<3; i++){
//         round = i+1
        
//         for(let segundos=0; segundos<120; segundos++){
//             valorAleatorio1 = Math.random() * 100;
            
//             if(valorAleatorio1 < xEvento){
//                 tipoGolpe = sortearTipoGolpe();
//                 lutadorGolpe = sortearLutadorGolpe(xLutador1);
//                 registro.push(["round "+round, segundos, tipoGolpe, "lutador"+lutadorGolpe]);
//             }
//         }
//     }

//     return registro;
// }

// function sortearTipoGolpe(){
//     valorAleatorio = Math.random() * 100;

//     xSoco = 50;
//     xChute = xSoco + 44;
//     xZuera = xChute + 3;

//     if(valorAleatorio < xSoco){
//         return "soco";
//     }else if(valorAleatorio < xChute){
//         return "chute";
//     }else if(valorAleatorio < xZuera){
//         return "zuera";
//     }else{
//         return "especial";
//     }
// }

// function sortearLutadorGolpe(xLutador1){
//     valorAleatorio = Math.random() * 100;

//     if(valorAleatorio < xLutador1){
//         return 1;
//     }else{
//         return 2;
//     }
// }