let listaLutadores = JSON.parse(localStorage.getItem("lutadores")||"[]");

// obtém o proximo id de uma lista
function proximoId(lista){
  if(lista.length > 0){
    return lista[lista.length-1].id + 1;
  }else{
    return 1;
  }
}

// abre uma janela modal
function abrirJanela(idJanela){
  const body = document.querySelector("body");
  const modal = document.querySelector("#modal");
  const janela = document.querySelector(idJanela);

  modal.style.display = "flex";
  janela.style.display = "flex";

  window.scrollTo({top: 0});
  body.style.overflow = "hidden";
}

function fecharJanela(idJanela){
  const body = document.querySelector("body");
  const modal = document.querySelector("#modal");
  const janela = document.querySelector(idJanela);
  
  modal.style.display = "none";
  janela.style.display = "none";
  
  window.scrollTo({top: 0});
  body.style.overflow = "auto";
}

function carregarSelectLutadores(idSelect){
  let select = document.querySelector(idSelect);
  
  for(let lutador of listaLutadores){
    let option = document.createElement("option");
    option.textContent = lutador.nome;
    option.value = lutador.id;
    
    select.appendChild(option);
  }
}

// carrega os cards jogadores da index.html
function carregarLutadores(){
  let conteudo = "";

  for (lutador of listaLutadores){
    conteudo += `<article class="card-lutador" onclick="exibirDetalhes(${lutador.id})">
      <div class="card-img" style="background-image: url('../img/cards_background/${lutador.fundo}.jpeg');">
        <img src="/img/lutadores/lutador${lutador.imagem}.png" alt="${lutador.nome} foto" style="width: 100%">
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

function carregarPaginaLuta(){
  carregarSelectLutadores("#lutador1");
  carregarSelectLutadores("#lutador2");
}

// exibe um janela com os detalhes do lutador selecionado
function exibirDetalhes(id){
  abrirJanela("#janela-detalhes-lutador");

  const lutador = listaLutadores.find((lutador) => lutador.id == id);

  document.querySelector("#detalhes-nome").textContent = lutador.nome;
  document.querySelector("#detalhes-fundo").style.backgroundImage = `url(../img/cards_background/${lutador.fundo}.jpeg)`;
  document.querySelector("#detalhes-imagem").src = `/img/lutadores/lutador${lutador.imagem}.png`;
  document.querySelector("#detalhes-ataque").textContent = lutador.ataque;
  document.querySelector("#detalhes-defesa").textContent = lutador.defesa;
  document.querySelector("#detalhes-forca").textContent = lutador.forca;
  document.querySelector("#detalhes-velocidade").textContent = lutador.velocidade;
  document.querySelector("#detalhes-tecnica").textContent = lutador.tecnica;
  document.querySelector("#detalhes-peso").textContent = lutador.peso;
  document.querySelector(".bt-editar").href = `formulario.html?editar=true&id=${lutador.id}`;
  document.querySelector(".bt-deletar").onclick = () => deletarLutador(lutador.id); 
}

// carrega os dados do lutador em caso de edição
function carregarDadosFormulario(){
  const parametros = new URLSearchParams(window.location.search);

  const editar = parametros.get("editar");
  
  const btConfirmar = document.querySelector("#bt-confirmar");

  if(editar != "true"){
    btConfirmar.onclick = () => cadastrarLutador();
    btConfirmar.innerHTML = "<i class='fa-solid fa-check'></i> Cadastrar Lutador";
  }else {
    const id = parametros.get("id");
    const lutador = listaLutadores.find((lutador) => lutador.id == id);

    document.querySelector("#nome").value = lutador.nome;
    atualizarNome()

    atualizarImagem("fundo", lutador.fundo);
    atualizarImagem("lutador", lutador.imagem);

    ataque = document.querySelector("#ataque").value  = lutador.ataque;
    defesa = document.querySelector("#defesa").value = lutador.defesa;
    forca = document.querySelector("#forca").value = lutador.forca;
    velocidade = document.querySelector("#velocidade").value = lutador.velocidade;
    tecnica = document.querySelector("#tecnica").value = lutador.tecnica;
    peso = document.querySelector("#peso").value = lutador.peso;

    atualizarAtributo("ataque");
    atualizarAtributo("defesa");
    atualizarAtributo("forca");
    atualizarAtributo("velocidade");
    atualizarAtributo("tecnica");
    atualizarAtributo("peso");
    
    btConfirmar.onclick = () => editarLutador(lutador.id);
    btConfirmar.innerHTML = "<i class='fa-solid fa-check'></i> Editar Lutador";
  }
}

// ----- funções que atualizam o card do formulário ----- // 
function atualizarNome(){
  let nome = document.querySelector("#nome").value;
  const nomeCard = document.querySelector(".lutador-nome");
  
  if(nome.trim() == ""){
    nome = "Nome";
  }

  nomeCard.textContent = nome;
}

function atualizarImagem(tipo, id){
  const listaBotoes = document.querySelectorAll(`.${tipo}-selecionado`);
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

function atualizarAtributo(atributo){
  const atributoValor = document.querySelector("#"+atributo).value;
  const atributoCard = document.querySelector("#card-"+atributo);

  atributoCard.textContent = atributoValor;
}

function obterDadosFormulario(){
  const nome = document.querySelector("#nome").value.trim();
  const fundo = document.querySelector(".fundo-selecionado").id.replace("fundo-", "");
  const imagem = document.querySelector(".lutador-selecionado").id.replace("lutador-", "");
  const ataque = Number(document.querySelector("#ataque").value);
  const defesa = Number(document.querySelector("#defesa").value);
  const forca = Number(document.querySelector("#forca").value);
  const velocidade = Number(document.querySelector("#velocidade").value);
  const tecnica = Number(document.querySelector("#tecnica").value);
  const peso = Number(document.querySelector("#peso").value);

  const temCamposVazios = 
    !nome || !fundo || !imagem ||
    !document.querySelector("#ataque").value ||
    !document.querySelector("#defesa").value ||
    !document.querySelector("#forca").value ||
    !document.querySelector("#velocidade").value ||
    !document.querySelector("#tecnica").value ||
    !document.querySelector("#peso").value;

  if (temCamposVazios) {
    alert("Não deixe campos vazios, tente novamente.");
    return null;
  }

  return {nome, fundo, imagem, ataque, defesa, forca, velocidade, tecnica, peso};
}

function cadastrarLutador(){
  let lutador = obterDadosFormulario();
  if (!lutador) return;

  const id = proximoId(listaLutadores);
  lutador.id = id;

  listaLutadores.push(lutador);

  localStorage.setItem("lutadores", JSON.stringify(listaLutadores));
  
  window.location.href = "index.html";
}

function editarLutador(id){
  let lutadorNovo = obterDadosFormulario();
  if (!lutadorNovo) return;

  const lutadorAntigo = listaLutadores.find((lutador) => lutador.id == id);
  
  lutadorAntigo.nome = lutadorNovo.nome;
  lutadorAntigo.fundo = lutadorNovo.fundo;
  lutadorAntigo.imagem = lutadorNovo.imagem;
  lutadorAntigo.ataque = lutadorNovo.ataque;
  lutadorAntigo.defesa = lutadorNovo.defesa;
  lutadorAntigo.forca = lutadorNovo.forca;
  lutadorAntigo.velocidade = lutadorNovo.velocidade;
  lutadorAntigo.tecnica = lutadorNovo.tecnica;
  lutadorAntigo.peso = lutadorNovo.peso;
  
  localStorage.setItem("lutadores", JSON.stringify(listaLutadores));
  
  window.location.href = "index.html";
}

function deletarLutador(id){
  listaLutadores = listaLutadores.filter((lutador) => lutador.id != id);
  
  localStorage.setItem("lutadores", JSON.stringify(listaLutadores));
  
  window.location.href = "index.html";
}

function prepararPlacar(lutador1, lutador2){
  const lutadores = [lutador1, lutador2];
  
  for (let i=0; i<2; i++){
    const cardNome = document.querySelectorAll(".card-nome");

    cardNome[i].textContent = lutadores[i].nome;
  }
}

function iniciarLuta(){
  document.querySelector("header").style.display = "flex";
  document.querySelector("menu").style.display = "none";

  const idLutador1 = document.querySelector("#lutador1").value;
  const idLutador2 = document.querySelector("#lutador2").value;

  const lutador1 = listaLutadores.find((lutador) => lutador.id == idLutador1);
  const lutador2 = listaLutadores.find((lutador) => lutador.id == idLutador2);

  prepararPlacar(lutador1, lutador2);

  registro = simularLuta(lutador1, lutador2);

  for(evento of registro){
    console.log(evento);
  }
}


function simularLuta(lutador1, lutador2){
    xEvento = 12;
    xLutador1 = 50;
    xLutador2 = 50;

    let registro = []
    for(let i=0; i<3; i++){
        round = i+1
        
        for(let segundos=0; segundos<120; segundos++){
            valorAleatorio1 = Math.random() * 100;
            
            if(valorAleatorio1 < xEvento){
                tipoGolpe = sortearTipoGolpe();
                lutadorGolpe = sortearLutadorGolpe(xLutador1);
                registro.push(["round "+round, segundos, tipoGolpe, "lutador"+lutadorGolpe]);
            }
        }
    }

    return registro;
}

function sortearTipoGolpe(){
    valorAleatorio = Math.random() * 100;

    xSoco = 50;
    xChute = xSoco + 44;
    xZuera = xChute + 3;

    if(valorAleatorio < xSoco){
        return "soco";
    }else if(valorAleatorio < xChute){
        return "chute";
    }else if(valorAleatorio < xZuera){
        return "zuera";
    }else{
        return "especial";
    }
}

function sortearLutadorGolpe(xLutador1){
    valorAleatorio = Math.random() * 100;

    if(valorAleatorio < xLutador1){
        return 1;
    }else{
        return 2;
    }
}