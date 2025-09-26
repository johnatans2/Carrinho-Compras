let carrinhoCompras=[];
let carrinho=window.document.querySelector("#lista-produtos");
let valorTotal=window.document.querySelector("#valor-total");
function adicionarProduto(elementoProduto=window.document.querySelector("#produto").value.split("- R$"),quantidade=window.parseInt(window.document.querySelector("#quantidade").value)){
	let produto=elementoProduto[0];
	let preco=window.parseFloat(elementoProduto[1])*quantidade;
	let mensagem='';
	let total=0;
	carrinhoCompras.push([quantidade,produto,preco]);
	for(let indice=0;indice<carrinhoCompras.length;indice++){
		mensagem+=`<span class="texto-azul">${carrinhoCompras[indice][0]}x</span> ${carrinhoCompras[indice][1]} <span class="texto-azul">R$${carrinhoCompras[indice][2]}</span></br>`;
		total+=carrinhoCompras[indice][2];
	}
	carrinho.innerHTML=mensagem;
	valorTotal.innerText=`R$${total}`;
}
function limparCarrinho(){
	carrinhoCompras=[];
	carrinho.innerHTML='';
	valorTotal.innerText="R$0";
}