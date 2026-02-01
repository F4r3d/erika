const slides = document.querySelectorAll('.slide');
let currentSlide = 0;

function nextSlide() {
    // Remove a classe active do slide atual
    slides[currentSlide].classList.remove('active');
    
    // Calcula o próximo índice (volta ao zero se chegar no fim)
    currentSlide = (currentSlide + 1) % slides.length;
    
    // Adiciona a classe active no novo slide
    slides[currentSlide].classList.add('active');
}

// Inicia o ciclo
setInterval(nextSlide, 3000);

///////////////////////////////////////////////////////////

document.querySelectorAll('nav a, .link-categoria').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault(); // Impede o salto da página

        // 1. Pega o ID da seção que queremos mostrar (ex: #escopo-a)
        const targetId = this.getAttribute('href');

        // 2. Remove a classe 'active-section' de todas as seções
        document.querySelectorAll('section').forEach(sec => {
            sec.classList.remove('active-section');
        });

        // 3. Mostra apenas a seção clicada
        const targetSection = document.querySelector(targetId);
        targetSection.classList.add('active-section');

        // 4. (Opcional) Marca o link do menu como ativo
        document.querySelectorAll('nav a').forEach(l => l.classList.remove('active-link'));
        this.classList.add('active-link');

        if (targetId === '#ima-afetivo') {
            renderizarCardsPorCategoria('ima', 'grid-imas');
        } else if (targetId === '#sempre-memoria-joias') {
            renderizarCardsPorCategoria('joia', 'grid-joias');
        }
    });
});

///////////////////////////////////////////////////////////


function renderizarCardsPorCategoria(categoriaFiltro, idContainer) {
    const container = document.getElementById(idContainer);
    if (!container) return; // Segurança: se o container não existir, não faz nada

    const listaFiltrada = tabela.filter(item => item.categoria === categoriaFiltro);

    container.innerHTML = listaFiltrada.map(produto => `
        <div class="card" onclick="abrirModal('${produto.id}')">
            <img src="img/${produto.fotoCard}" alt="${produto.titulo}">
            <div class="card-info">
                <h3>${produto.titulo}</h3>
                <p class="preco">${produto.preco}</p>
            </div>
        </div>
    `).join('');
}

///////////////////////////////////////////////////////////

function abrirModal(idDoProduto) {
    // 1. Encontra o produto certo na tabela através do ID
    const produto = tabela.find(p => p.id === idDoProduto);

    // Se por acaso não achar o produto, não faz nada
    if (!produto) return;

    // 2. Preenche os campos básicos
    document.getElementById('modalItem').classList.remove('ocultar');
    document.getElementById('modalTitulo').innerText = produto.titulo;
    document.getElementById('modalDescritivo').innerText = produto.descritivo;
    document.getElementById('modalPreco').innerText = produto.preco;
    document.getElementById('modalMsg1').innerText = produto.mensagem1;
    document.getElementById('modalMsg2').innerText = produto.mensagem2;

    document.body.classList.add('sem-scroll');

    // 3. Foto Principal
    const fotoPrincipal = document.getElementById('modalFotoDestaque'); 
    fotoPrincipal.src = `img/${produto.fotosModal[0]}`; // Pega a primeira foto da lista

    // 4. Miniaturas (Caso tenha mais de uma foto)
    const containerMiniaturas = document.getElementById('modalMiniaturas');
    containerMiniaturas.innerHTML = ""; // Limpa miniaturas anteriores

    if (produto.fotosModal.length > 1) {
        produto.fotosModal.forEach((fotoNome, index) => {
            const mini = document.createElement('img');
            mini.src = `img/${fotoNome}`;
            mini.classList.add('mini-foto');

            if (index === 0) {
                mini.classList.add('ativa');
            }

            // Ao clicar na miniatura, ela vira a principal:
            mini.onclick = function() {
                document.getElementById('modalFotoDestaque').src = `img/${fotoNome}`;

                // Tira a borda de todas as miniaturas e coloca só nesta clicada
                document.querySelectorAll('.mini-foto').forEach(m => m.classList.remove('ativa'));
                this.classList.add('ativa');
            };

            containerMiniaturas.appendChild(mini);
            });
    }

    // --- CONFIGURAÇÃO DO WHATSAPP ---
    const btnZap = document.getElementById('linkWhatsapp');
    const numeroWhatsApp = "553493151538"; //5511998067848"
    const mensagem = encodeURIComponent(`Olá! \n Vi no site e tenho interesse na peça: \n *${produto.titulo}*`);
    
    // 1. Define o link correto
    btnZap.href = `https://wa.me/${numeroWhatsApp}?text=${mensagem}`;

    // 2. BLINDAGEM: Impede que o clique feche o modal
    btnZap.onclick = function(e) {
        // Impede que o clique "suba" para o fundo do modal e o feche
        e.stopPropagation();
    };

}

///////////////////////////////////////////////////////////

// Garante que o código rode depois que o HTML carregar
document.addEventListener('DOMContentLoaded', () => {
    
    const botaoFechar = document.getElementById('closeModal');
    const modal = document.getElementById('modalItem');

    if (botaoFechar) {
        botaoFechar.onclick = function() {
            modal.classList.add('ocultar');
            document.body.classList.remove('sem-scroll');
        };
    }

    // Fechar ao clicar fora do modal (na área escura)
    window.onclick = function(event) {
        if (event.target == modal) {
            modal.classList.add('ocultar');
            document.body.classList.remove('sem-scroll');
        }
    };
});


///////////////////////////////////////////////////////////


// Seleciona todos os links do menu
// const linksMenu = document.querySelectorAll('nav a');

// linksMenu.forEach(link => {
//     link.addEventListener('click', function() {
//         linksMenu.forEach(l => l.classList.remove('active'));
//         this.classList.add('active');
//     });
// });

// 1. Seleciona os links do menu e também os links das imagens
const linksMenu = document.querySelectorAll('nav a');
const linksImagens = document.querySelectorAll('.link-categoria'); // A classe que demos às fotos

// FUNÇÃO PARA ATUALIZAR O MENU
function atualizarDestaqueMenu(idAlvo) {
    linksMenu.forEach(l => {
        l.classList.remove('active');
        // Se o href do link for igual ao ID da seção que abrimos, destaca ele
        if (l.getAttribute('href') === idAlvo) {
            l.classList.add('active');
        }
    });
}

// 2. Ação ao clicar no Menu
linksMenu.forEach(link => {
    link.addEventListener('click', function(e) {
        // e.preventDefault(); // (Se você já usa, mantenha)
        const id = this.getAttribute('href');
        atualizarDestaqueMenu(id);
        // Aqui continua seu código de mostrar/esconder seções...
    });
});

// 3. Ação ao clicar nas Imagens do Início
linksImagens.forEach(link => {
    link.addEventListener('click', function(e) {
        // e.preventDefault();
        const id = this.getAttribute('href');
        atualizarDestaqueMenu(id);
        // Aqui você chama a mesma lógica de mostrar a seção...
    });
});

// 4. DESTAQUE INICIAL (Executa assim que a página abre)
// Isso garante que o "Início" comece aceso
atualizarDestaqueMenu('#inicio');