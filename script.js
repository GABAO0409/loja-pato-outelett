
// Lista de produtos
const produtos = [
  // Roupas
  { id: 1, nome: "Camisa Casual", categoria: "roupas", preco: "R$ 79,90", descricao: "Camisa casual confortável e estilosa para o dia a dia.", imagem: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=150&q=80" },
  { id: 2, nome: "Jaqueta Jeans", categoria: "roupas", preco: "R$ 199,00", descricao: "Jaqueta jeans clássica, ideal para todas as estações.", imagem: "https://images.unsplash.com/photo-1614699745279-2c61bd9d46b5?q=80&w=765&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
 
  // Tênis
  { id: 3, nome: "Tênis Esportivo", categoria: "tenis", preco: "R$ 249,90", descricao: "Tênis esportivo com excelente amortecimento e design moderno.", imagem: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
  { id: 4, nome: "Tênis Casual", categoria: "tenis", preco: "R$ 179,00", descricao: "Tênis casual confortável, perfeito para o dia a dia.", imagem: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?q=80&w=1996&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
 
  // Pulseiras
  { id: 5, nome: "Pulseira de Couro", categoria: "pulseiras", preco: "R$ 59,90", descricao: "Pulseira feita em couro legítimo, confortável e durável.", imagem: "https://images.unsplash.com/photo-1666722548230-6a44a9f0d4fa?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
  { id: 6, nome: "Pulseira Trançada", categoria: "pulseiras", preco: "R$ 45,00", descricao: "Pulseira artesanal trançada com design único.", imagem: "https://images.unsplash.com/photo-1626122509259-ea8e0a136ada?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
 
  // Colares
  { id: 7, nome: "Colar Minimalista", categoria: "colares", preco: "R$ 89,00", descricao: "Colar simples e elegante, perfeito para qualquer ocasião.", imagem: "https://images.unsplash.com/photo-1659708701940-e60893ef03d0?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
  { id: 8, nome: "Colar de Pérolas", categoria: "colares", preco: "R$ 120,00", descricao: "Colar clássico de pérolas, ideal para eventos formais.", imagem: "https://images.unsplash.com/photo-1725918319167-c05a16b483a4?q=80&w=725&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
 
  // Relógios
  { id: 9, nome: "Relógio Esportivo", categoria: "relogios", preco: "R$ 350,00", descricao: "Relógio esportivo resistente à água e com múltiplas funções.", imagem: "https://images.unsplash.com/photo-1669480380743-f76990b9bc44?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
  { id: 10, nome: "Relógio Clássico", categoria: "relogios", preco: "R$ 420,00", descricao: "Relógio clássico com pulseira de couro legítimo.", imagem: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=150&q=80" },
 
  // Anéis
  { id: 11, nome: "Anel de Prata", categoria: "aneis", preco: "R$ 99,90", descricao: "Anel de prata 925 com design moderno e sofisticado.", imagem: "https://images.unsplash.com/photo-1562249004-1f7289c19c49?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
  { id: 12, nome: "Anel com Pedra", categoria: "aneis", preco: "R$ 120,00", descricao: "Anel com pedra natural para dar um toque especial.", imagem: "https://images.unsplash.com/photo-1685970732254-d2d1f43ddc7c?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" }
];
 
// Elementos do DOM
const produtosGrid = document.getElementById("produtos-grid");
const searchInput = document.getElementById("search");
const filterButtons = document.querySelectorAll(".filter-btn");
const modal = document.getElementById("modal-produto");
const modalImg = document.getElementById("modal-img");
const modalTitulo = document.getElementById("modal-titulo");
const modalDesc = document.getElementById("modal-desc");
const modalPreco = document.getElementById("modal-preco");
const btnFechar = modal.querySelector(".close-btn");
const btnComprar = document.getElementById("btn-comprar");
 
// Exibe os produtos no grid
function exibirProdutos(lista) {
  produtosGrid.innerHTML = lista.length
    ? lista.map(criarCardProduto).join("")
    : "<p>Nenhum produto encontrado.</p>";
 
  document.querySelectorAll(".produto-card").forEach(card => {
    card.addEventListener("click", () => abrirModal(JSON.parse(card.dataset.produto)));
    card.addEventListener("keypress", e => {
      if (["Enter", " "].includes(e.key)) abrirModal(JSON.parse(card.dataset.produto));
    });
  });
}
 
// Cria o HTML de um produto
function criarCardProduto(produto) {
  const { nome, preco, imagem } = produto;
  const dados = JSON.stringify(produto).replace(/"/g, "&quot;");
  return `
    <div class="produto-card" tabindex="0" role="listitem" data-produto="${dados}">
      <img src="${imagem}" alt="${nome}" onerror="this.src='placeholder.jpg'" />
      <h3>${nome}</h3>
      <p>${preco}</p>
    </div>
  `;
}
 
// Filtra por categoria e busca
function filtrarProdutos(categoria) {
  filterButtons.forEach(btn => {
    const ativo = btn.dataset.filter === categoria;
    btn.classList.toggle("active", ativo);
    btn.setAttribute("aria-pressed", ativo);
  });
 
  let lista = categoria === "all" ? [...produtos] : produtos.filter(p => p.categoria === categoria);
 
  const termo = searchInput.value.trim().toLowerCase();
  if (termo) {
    lista = lista.filter(p => p.nome.toLowerCase().includes(termo));
  }
 
  exibirProdutos(lista);
}
 
// Abre modal com informações do produto
function abrirModal(produto) {
  const { nome, descricao, preco, imagem } = produto;
  modalImg.src = imagem;
  modalImg.alt = nome;
  modalTitulo.textContent = nome;
  modalDesc.textContent = descricao;
  modalPreco.textContent = preco;
 
  modal.classList.remove("hidden");
  modal.setAttribute("aria-hidden", "false");
  btnComprar.onclick = () => alert(`Você comprou: ${nome}`);
}
 
// Fecha modal
function fecharModal() {
  modal.classList.add("hidden");
  modal.setAttribute("aria-hidden", "true");
}
 
// Eventos
searchInput.addEventListener("input", () => {
  const categoriaAtiva = document.querySelector(".filter-btn.active").dataset.filter;
  filtrarProdutos(categoriaAtiva);
});
 
filterButtons.forEach(btn => btn.addEventListener("click", () => filtrarProdutos(btn.dataset.filter)));
 
btnFechar.addEventListener("click", fecharModal);
modal.addEventListener("click", e => e.target === modal && fecharModal());
window.addEventListener("keydown", e => e.key === "Escape" && !modal.classList.contains("hidden") && fecharModal());
 
// Inicialização
filtrarProdutos("all");