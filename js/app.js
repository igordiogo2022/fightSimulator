let listaLutadores = JSON.parse(localStorage.getItem("lutadores")||"[]");

const narracoesAcertos = [
  "Sequência de golpes de LUT_ATACANDO.",
  "Se continuar assim, LUT_DEFENDENDO vai tomar nocaute.",
  "Surra pra 10, LUT_DEFENDENDO tá tomando sozinho.",
  "LUT_DEFENDENDO apanhando muito.",
  "1, 2, 3 socos seguidos de LUT_ATACANDO.",
  "Traz uma água pra LUT_DEFENDENDO que ele vai precisar.",
  "LUT_DEFENDENDO virou saco de pancadas, só está apanhando.",
  "Se o juiz não parar, LUT_DEFENDENDO vai cair de tanto apanhar.",
  "LUT_DEFENDENDO já apanhou tanto que nem sabe onde está.",
  "LUT_ATACANDO deve ter brigado com a mulher e tá descontando em LUT_DEFENDENDO.",
  "Chama a ambulância que desse jeito, LUT_DEFENDENDO não vai aguentar."
];

const narracoesErros = [
  "Alguém dá um óculos para LUT_ATACANDO, tá errando tudo.",
  "LUT_ATACANDO deve tá caçando borboletas, errando tudo.",
  "LUT_DEFENDENDO parece uma mosca de tão veloz, desvia de tudo.",
  "Errou um, errou dois, errou três... Strike de erros de LUT_ATACANDO."
];

const narracoesEspeciais = [
  "UMA VOADORA ESPETACULAR DE LUT_ATACANDO!!!",
  "UM LINDO CRUZADO DE DIREITA DE LUT_ATACANDO!!!",
  "UM SOCO INCRÍVEL QUE FEZ LUT_DEFENDENDO BALANÇAR!!!"
];

const narracoesNocaute = [
  "LUT_DEFENDENDO VAI PRA LONAAAAAAAAAAAAAAAAAAA!!!!",
  "É 1, É 2, É 3... NOCAUTEEEEEEEEEEEEEEEEE DE LUT_ATACANDO!!!",
  "LUT_DEFENDENDO DEITOU SEM SONO! É NOCAUTE DE LUT_ATACANDO!!!"
];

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

function modoCompacto(){
  const inputModoCompacto = document.querySelector("#modo-compacto");
  const main = document.querySelector("main");
  const tabelas = document.querySelectorAll(".card-lutador table");
  const lutadoresNomes = document.querySelectorAll(".lutador-nome");
  
  if(inputModoCompacto.checked){
    main.style.padding = "1% 0%";
    main.style.gridTemplateColumns = "repeat(5, 1fr)";
    
    for (tabela of tabelas){
      tabela.style.fontSize = "12px";
    }

    for (nome of lutadoresNomes){
      nome.style.fontSize = "18px";
    }
  }else{
    main.style.padding = "1% 4%";
    main.style.gridTemplateColumns = "repeat(4, 1fr)";
    
    for (tabela of tabelas){
      tabela.style.fontSize = "15px";
    }

    for (nome of lutadoresNomes){
      nome.style.fontSize = "23px";
    }
  }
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
    const cardFundo = document.querySelectorAll(".div-img-lutador");
    const cardImg = document.querySelectorAll(".img-lutador");

    cardNome[i].textContent = lutadores[i].nome;
    cardFundo[i].style.backgroundImage = `url(../img/cards_background/${lutadores[i].fundo}.jpeg)`;
    cardImg[i].src = `/img/lutadores/lutador${lutadores[i].imagem}.png`;
  }
}

function iniciarLuta(){
  const idLutador1 = document.querySelector("#lutador1").value;
  const idLutador2 = document.querySelector("#lutador2").value;

  console.log(idLutador1);
  
  if(idLutador1 == idLutador2 || idLutador1 == -1 || idLutador2 == -1){
    return alert("Seleção de lutadores inválida, tente novamente.");
  }
  
  document.querySelector("header").style.display = "flex";
  document.querySelector("main").style.display = "flex";
  document.querySelector("menu").style.display = "none";

  const lutador1 = listaLutadores.find((lutador) => lutador.id == idLutador1);
  const lutador2 = listaLutadores.find((lutador) => lutador.id == idLutador2);


  const velocidade = document.querySelector('input[name="velocidade"]:checked').value;

  prepararPlacar(lutador1, lutador2);
  
  let registro = simularLuta(lutador1, lutador2);

  rodarPartida(registro, velocidade);

  // testesBalanceamento(100, lutador1, lutador2);
}

function rodarPartida(registro, velocidade) {
  const roundHtml = document.querySelector("#round");
  const timer = document.querySelector("#timer");
  const vidaLutador1 = document.querySelector("#vida-lutador1");
  const vidaLutador2 = document.querySelector("#vida-lutador2");
  const vidaTexto = document.querySelectorAll(".card-vida");

  let segundos = 0;
  let round = 1;
  let sequenciaGolpes = [null, null, 0];
  
  const intervalo = setInterval(() => {
    if (segundos >= 120) {
      segundos = 0;
      round++;
    }

    segundos++;
    timerConteudo = `${String(Math.floor(segundos/60)).padStart(2, "0")} : ${String(segundos % 60).padStart(2, "0")}`;
    timer.textContent = timerConteudo;
    roundHtml.textContent = `Round ${round}`;

    for(evento of registro){
      if(evento.round == round && evento.segundos == segundos){
        vidaTexto[0].textContent = `VIDA: ${Math.ceil(evento.vida1)}%`;
        vidaLutador1.value = evento.vida1;
        vidaTexto[1].textContent = `VIDA: ${Math.ceil(evento.vida2)}%`;
        vidaLutador2.value = evento.vida2;

        if(sequenciaGolpes[0] == evento.lutadorAtacando && sequenciaGolpes[1] == evento.acertouGolpe){
            sequenciaGolpes[2]++;
        }else{
          sequenciaGolpes[0] = evento.lutadorAtacando;
          sequenciaGolpes[1] = evento.acertouGolpe;
          sequenciaGolpes[2] = 1;
        }

        if(sequenciaGolpes[2] >= 4){
          narrarEvento(
            round, 
            evento.lutadorAtacando.nome, 
            evento.lutadorDefendendo.nome, 
            sequenciaGolpes[1]);

          sequenciaGolpes = [null, null, 0];
        }

        if(evento.tipoGolpe == "especial" && evento.acertouGolpe){
          narrarEvento(
            round, 
            evento.lutadorAtacando.nome, 
            evento.lutadorDefendendo.nome, 
            "especial");
        }

        if(evento.vida1==0 || evento.vida2==0){
          narrarEvento(
            round,
            evento.lutadorAtacando.nome, 
            evento.lutadorDefendendo.nome, 
            "nocaute");

          clearInterval(intervalo);
        }
      }
    }

    if(segundos >= 120 && round == 3){
      clearInterval(intervalo);
    }

  }, velocidade);
}

function simularLuta(lutador1, lutador2){
  let xEvento = 50;
  let xEventoLutador1 = calcularChance(lutador1.ataque, lutador2.ataque, 0.3);
  lutador1.vida = 100;
  lutador2.vida = 100;

  let registro = []
  for(let i=0; i<3; i++){
    round = i+1
    
    for(let segundos=1; segundos<120; segundos++){
      valorAleatorio1 = Math.random() * 100;
      
      if(valorAleatorio1 < xEvento){
        let [lutadorAtacando, lutadorDefendendo] = sortearLutador(xEventoLutador1, lutador1, lutador2);
        tipoGolpe = sortearTipoGolpe();

        xAcertoGolpe = calcularChance(lutadorAtacando.tecnica, lutadorDefendendo.velocidade, 0.3);

        acertouGolpe = sortearAcertoGolpe(xAcertoGolpe);

        if(acertouGolpe){
          danoGolpe = (calcularDanoGolpe(
            tipoGolpe,
            lutadorAtacando.forca, 
            lutadorAtacando.peso, 
            lutadorDefendendo.peso, 
            lutadorDefendendo.defesa)).toFixed(2);
        }else{
          danoGolpe = 0;
        }

        lutadorDefendendo.vida -= danoGolpe;
        lutadorDefendendo.vida = Math.max(0, lutadorDefendendo.vida);

        registro.push({
          round, 
          segundos, 
          tipoGolpe, 
          lutadorAtacando,
          lutadorDefendendo,
          vida1: lutador1.vida,
          vida2: lutador2.vida,
          acertouGolpe, 
          dano: danoGolpe});

        
          if(lutadorDefendendo.vida <= 0){
            round = 3;
            segundos = 120;
          }
        }
    }
  }

  return registro;
}

function calcularChance(atributo1, atributo2, K) {
  const diferenca = atributo1 - atributo2;

  let x = 50 + diferenca * K;

  return (x);
}

function sortearLutador(xLutador1, lutador1, lutador2) {
  valorAleatorio = Math.random() * 100;

  if(valorAleatorio < xLutador1){
    return [lutador1, lutador2];
  }else{
    return [lutador2, lutador1];
  }
}

function sortearTipoGolpe() {
  valorAleatorio = Math.random() * 100;

  xSoco = 78.94;
  xChute = xSoco + 17.54;
  xEspecial = xChute + 3.51;

  if(valorAleatorio < xSoco){
    return "soco";
  }else if(valorAleatorio < xChute){
    return "chute";
  }else if(valorAleatorio < xEspecial){
    return "especial";
  }else{
    return "zuera";
  }
}

function sortearAcertoGolpe(xAcertoGolpe) {
  valorAleatorio = Math.random() * 100;

  if(valorAleatorio < xAcertoGolpe){
    return true;
  }else{
    return false;
  }
}

function calcularDanoGolpe(golpe, forca, pesoAtacante, pesoDefensor, defesa){
  let forcaDoGolpe = forca * 0.5 + pesoAtacante * 0.5;
  let resistencia = defesa * 0.5 + pesoDefensor * 0.5;

  let diferenca = (forcaDoGolpe - resistencia) * 0.05;

  let multiplicadorDano = Math.max(0.7, Math.min(1.3, 1 + diferenca * 0.2));

  if(golpe == "soco"){
    return 1 * multiplicadorDano;
  }else if(golpe == "chute"){
    return 3 * multiplicadorDano;
  }else if(golpe == "especial"){
    return 10 * multiplicadorDano;
  }else {
    return 30;
  }
}

function testesBalanceamento(qtdTestes, lutador1, lutador2){
  vitoriasLutador1 = 0;
  vitoriasLutador2 = 0;

  for(let i = 0;i<qtdTestes;i++){
    registro = simularLuta(lutador1, lutador2);

    qtdEventos = registro.length;
    qtdGolpes1 = registro.filter((evento) => evento.lutadorAtacando == lutador1).length;
    qtdGolpes2 = registro.filter((evento) => evento.lutadorAtacando == lutador2).length;
    qtdGolpesCorretos1 = registro.filter((evento) => evento.lutadorAtacando == lutador1 && evento.acertouGolpe==true).length;
    qtdGolpesCorretos2 = registro.filter((evento) => evento.lutadorAtacando == lutador2 && evento.acertouGolpe==true).length;
    danoSofrido1 = registro
    .filter((evento) => evento.lutadorAtacando == lutador2 && evento.acertouGolpe==true)
    .reduce((total, evento) => total + Number(evento.dano), 0);
    danoSofrido2 = registro
    .filter((evento) => evento.lutadorAtacando == lutador1 && evento.acertouGolpe==true)
    .reduce((total, evento) => total + Number(evento.dano), 0);

    if(lutador1.vida > lutador2.vida){
      vencedor = lutador1.nome;
      vitoriasLutador1++;
    }else{
      vencedor = lutador2.nome;
      vitoriasLutador2++;
    }

    console.log("Teste ", i+1);
    console.log("Qtd golpes na luta: ", qtdEventos);
    console.log("Qtd golpes lutador 1: ", qtdGolpes1);
    console.log("Qtd golpes lutador 2: ", qtdGolpes2);
    console.log("Qtd golpes corretos lutador 1: ", qtdGolpesCorretos1);
    console.log("Qtd golpes corretos lutador 2: ", qtdGolpesCorretos2);
    console.log("Dano sofrido lutador 1: ", danoSofrido1);
    console.log("Dano sofrido lutador 2: ", danoSofrido2);
    console.log("Vencedor: ", vencedor);
    console.log("------------------------------------------------");
  }

  console.log(`Vitorias ${lutador1.nome}: `, vitoriasLutador1);
  console.log(`Vitorias ${lutador2.nome}: `, vitoriasLutador2);
  
}

function narrarEvento(round, nomeLutadorAtacando, nomeLutadorDefendendo, tipo){
  const main = document.querySelector("main");
  const divNarracao = document.createElement("div");

  if(tipo == true){
    lista = narracoesAcertos;
  }else if(tipo == false){
    lista = narracoesErros;
  }else if(tipo == "especial"){
    lista = narracoesEspeciais;
    divNarracao.classList.add("narracao-especial");
    divNarracao.style.backgroundColor =  "#e5ff00a4";
  }else if(tipo == "nocaute"){
    lista = narracoesNocaute;
    divNarracao.classList.add("narracao-especial");
    divNarracao.style.backgroundColor =  "#ff8800";
  }

  let valorAleatorio = Math.floor(Math.random() * lista.length);

  let narracao = lista[valorAleatorio]; 

  narracao = narracao.replace("LUT_ATACANDO", nomeLutadorAtacando);
  narracao = narracao.replace("LUT_DEFENDENDO", nomeLutadorDefendendo);

  divNarracao.textContent = `Round ${round} - ${narracao}`;
  divNarracao.classList.add("evento-narracao");

  main.appendChild(divNarracao);
}