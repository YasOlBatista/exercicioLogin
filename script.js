const nomeUsuarioInput = document.getElementById('username');
const senhaUsuarioInput = document.getElementById('password');
const btnEntrar = document.getElementById('login-btn');
const secaoLogin = document.getElementById('login-section');
const secaoApp = document.getElementById('app-section');
const tituloBemVindo = document.getElementById('user-bemVindo');
const btnSair = document.getElementById('logout-btn');
const produtoInput = document.getElementById('product-name');
const precoInput = document.getElementById('product-preco');
const btnAdicionar = document.getElementById('add-product');
const lista = document.getElementById('product-list');

let carrinho = JSON.parse(localStorage.getItem('cart')) || [];

function atualizarTela() {
    const usuario = localStorage.getItem('user');

    if (usuario) {
        secaoLogin.classList.add('hidden');
        secaoApp.classList.remove('hidden');
        tituloBemVindo.innerHTML = `Bem-vinda, ${usuario}`;
        atualizarLista();
    } else {
        secaoLogin.classList.remove('hidden');
        secaoApp.classList.add('hidden');
    }
}

btnEntrar.addEventListener('click', () => {
    const nome = nomeUsuarioInput.value.trim();
    const senha = senhaUsuarioInput.value.trim();

    if (nome && senha) {
        localStorage.setItem('user', nome);
        atualizarTela();
    }
});

btnSair.addEventListener('click', () => {
    localStorage.removeItem('user');
    atualizarTela();
});

btnAdicionar.addEventListener('click', () => {
    const nome = produtoInput.value.trim();
    const preco = precoInput.value.trim();

    if (nome && preco) {
        const produto = { nome, preco };

        carrinho.push(produto);
        localStorage.setItem('cart', JSON.stringify(carrinho));

        produtoInput.value = '';
        precoInput.value = '';

        atualizarLista();
    }
});

function atualizarLista() {
    lista.innerHTML = '';

    carrinho.forEach((item, index) => {
        const li = document.createElement('li');

        li.innerHTML = `
            ${item.nome} - R$ ${item.preco}
            <button onclick="remover(${index})"><i class="fa-solid fa-x"></i></button>
        `;

        lista.appendChild(li);
    });
}

function remover(index) {
    carrinho.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(carrinho));
    atualizarLista();
}

window.addEventListener('storage', (evento) => {

    if (evento.key === 'user') {
        atualizarTela();
    }

    if (evento.key === 'cart') {
        carrinho = JSON.parse(localStorage.getItem('cart')) || [];
        atualizarLista();
    }

});

atualizarTela();