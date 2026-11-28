// ---------- v2: Hoje no computador (Bia, 28/11: "precisamos ver como o layout está no navegador") ----------
// O app no computador fica numa coluna de 560px no meio da tela (como no celular). Uma regra antiga, de quando ele ocupava
// a janela inteira, ainda dividia o Hoje em duas colunas a partir de 1000px de janela: dentro dos 560px os cartões ficavam
// espremidos na metade da esquerda e a da direita vazia. Aqui a divisão sai: no computador o Hoje fica igual ao celular.
{ const st = document.createElement('style'); st.textContent = `@media (min-width:1000px){
.v3-cols{display:block!important}
.v3-colB{position:static!important}
}`; TR.append(st); }
