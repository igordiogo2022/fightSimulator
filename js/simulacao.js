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