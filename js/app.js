let listaLutadores = JSON.parse(localStorage.getItem("lutadores")||"[]");

function proximoId(lista){
  if(lista.length > 0){
    return lista[lista.length-1].id + 1;
  }else{
    return 1;
  }
}

function carregarLutadores(){
  let conteudo = "";

  for (lutador of listaLutadores){
    conteudo += `<article class="card-lutador">
      <div class="card-img" style="background-image: url('../img/cards_background/${lutador.fundo}.jpeg');">
        <img src="/img/lutadores/lutador${lutador.lutador}.png" alt="${lutador.nome} foto" style="width: 100%">
      </div>
      <p class="lutador-nome">${lutador.nome}</p>
      <table>
        <tr>
          <td><i class="fa-solid fa-bomb" style="color: #d83333;"></i></td>
          <td>Ataque</td>
          <td>${lutador.ataque}</td>
        </tr>
        <tr>
          <td><i class="fa-solid fa-shield-halved" style="color: #3365d1;"></i></td>
          <td>Defesa</td>
          <td>${lutador.defesa}</td>
        </tr>
        <tr>
          <td><i class="fa-solid fa-dumbbell" style="color: #45ca45;"></i></td>
          <td>Força</td>
          <td>${lutador.forca}</td>
        </tr>
        <tr>
          <td><i class="fa-solid fa-bolt" style="color: #c04bc0;"></i></td>
          <td>Velocidade</td>
          <td>${lutador.velocidade}</td>
        </tr>
        <tr>
          <td><i class="fa-solid fa-brain" style="color: #f1a20d;"></i></td>
          <td>Técnica</td>
          <td>${lutador.tecnica}</td>
        </tr>
        <tr>
          <td><i class="fa-solid fa-weight-hanging" style="color: #ffffff;"></i></td>
          <td>Peso</td>
          <td>${lutador.peso}</td>
        </tr>
      </table>
    </article>`;
  }

  const main = document.querySelector("main");
  main.innerHTML += conteudo;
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

function obterDadosFormulario(){
  const nome = document.querySelector("#nome").value;
  const fundo = document.querySelector(".fundo-selecionado").id.replace("fundo-", "");
  const lutador = document.querySelector(".lutador-selecionado").id.replace("lutador-", "");
  const ataque = document.querySelector("#ataque").value;
  const defesa = document.querySelector("#defesa").value;
  const forca = document.querySelector("#forca").value;
  const velocidade = document.querySelector("#velocidade").value;
  const tecnica = document.querySelector("#tecnica").value;
  const peso = document.querySelector("#peso").value;

  return {nome, fundo, lutador, ataque, defesa, forca, velocidade, tecnica, peso};
}

function cadastrarLutador(){
  const lutador = obterDadosFormulario();

  const id = proximoId(listaLutadores);
  lutador.id = id;

  listaLutadores.push(lutador);

  localStorage.setItem("lutadores", JSON.stringify(listaLutadores));

  window.location.href = "index.html";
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