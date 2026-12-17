/* Conteúdo do jogo separado da lógica para tornar os níveis fáceis de manter. */
window.SWAPPY_LEVELS = [
  {name:'Primeiras formas',kind:'score',goal:1000,moves:20},
  {name:'Coleção coral',kind:'collect',colour:0,amount:18,moves:23,goal:1100},
  {name:'Degelo',kind:'ice',amount:8,moves:24,goal:1300},
  {name:'Azul em foco',kind:'collect',colour:3,amount:24,moves:24,goal:1700},
  {name:'Ritmo',kind:'score',goal:2600,moves:26},
  {name:'Gelo duplo',kind:'ice',amount:12,moves:29,goal:1900,layers:2},
  {name:'Verde em foco',kind:'collect',colour:2,amount:30,moves:28,goal:2500},
  {name:'Oficina',kind:'special',amount:3,moves:27,goal:2200},
  {name:'Equilíbrio',kind:'collect',colour:4,amount:32,moves:29,goal:2800},
  {name:'Cristais',kind:'ice',amount:14,moves:31,goal:2300,layers:2},
  {name:'Reação em cadeia',kind:'special',amount:5,moves:30,goal:3500},
  {name:'Horizonte',kind:'collect',colour:1,amount:40,moves:32,goal:3300}
];
