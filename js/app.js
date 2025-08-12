const foneDeOuvido = 100;
const celular = 1400;
const oculosVR = 5000;
let valorFinal = 0;


function adicionar(){
    let produto = document.getElementById('produto').value;
    let quantidade = parseInt(document.getElementById('quantidade').value);
    let totalElemento = document.getElementById('valor-total');
    let nomeProduto;


    if (isNaN(quantidade) || quantidade < 0) {
        alert('Valores inválidos. Digite novamente')
    } else if (produto.includes('Fone de ouvido')) {
        valorFinal += foneDeOuvido * quantidade;
        nomeProduto ='Fone de ouvido';
        adicionarProdutoLista(quantidade, nomeProduto, foneDeOuvido);
        limparCampo();
        
    } else if (produto.includes('Celular')) {
        valorFinal += celular * quantidade;
        nomeProduto ='Celular';
        adicionarProdutoLista(quantidade, nomeProduto, celular);
        limparCampo();
        
    } else {
        valorFinal += oculosVR * quantidade;
        nomeProduto ='Óculos VR';
        adicionarProdutoLista(quantidade, nomeProduto, oculosVR);
        limparCampo();
    }

    totalElemento.innerHTML = `R$${valorFinal}`;   
}

function adicionarProdutoLista(quantidade, produto, tipoProduto){
    let listaProdutos = document.getElementById('lista-produtos');

    listaProdutos.innerHTML += `
    <section class="carrinho__produtos__produto">
        <span class="texto-azul">${quantidade}x</span> ${produto} <span class="texto-azul">R$${tipoProduto}</span>
    </section>`
}

function limparCampo() {
    document.getElementById('quantidade').value = '';
}

function limpar() {
    document.getElementById('lista-produtos').innerHTML = '';
}