const translations = {
    pt: { "hero-title": "Traga a Natureza para Casa", "hero-subtitle": "Plantas selecionadas para alegrar seu ambiente.", "prod1-name": "Cacto Mini", "prod2-name": "Jiboia Pendente", "prod3-name": "Costela de Adão", "add-to-cart": "Comprar", "cart-title": "Meu Carrinho", "checkout": "Finalizar Pedido" },
    es: { "hero-title": "Lleva la Naturaleza a Casa", "hero-subtitle": "Plantas seleccionadas para alegrar tu ambiente.", "prod1-name": "Cactus Mini", "prod2-name": "Jiboia Colgante", "prod3-name": "Costilla de Adán", "add-to-cart": "Comprar", "cart-title": "Mi Carrito", "checkout": "Finalizar Pedido" },
    en: { "hero-title": "Bring Nature Home", "hero-subtitle": "Selected plants to brighten your environment.", "prod1-name": "Mini Cactus", "prod2-name": "Trailing Pothos", "prod3-name": "Monstera Deliciosa", "add-to-cart": "Buy Now", "cart-title": "My Cart", "checkout": "Checkout" }
};
let cart = [];
function setLanguage(lang) {
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        el.textContent = translations[lang][key];
    });
}
document.getElementById('language-selector').addEventListener('change', (e) => setLanguage(e.target.value));
document.getElementById('theme-toggle').addEventListener('click', () => {
    const theme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', theme);
});
document.querySelectorAll('.add-to-cart').forEach(btn => {
    btn.addEventListener('click', (e) => {
        const card = e.target.closest('.product-card');
        cart.push({ name: card.querySelector('h3').textContent, price: card.querySelector('.price').textContent });
        document.getElementById('cart-count').textContent = cart.length;
        alert('Adicionado ao carrinho! 🌿');
    });
});
const modal = document.getElementById('cart-modal');
document.querySelector('.cart-icon').onclick = () => {
    const list = document.getElementById('cart-items');
    list.innerHTML = cart.map(i => `<div style="margin-bottom:10px">${i.name} - ${i.price}</div>`).join('');
    modal.style.display = 'block';
};
document.querySelector('.close').onclick = () => modal.style.display = 'none';
window.onclick = (e) => { if(e.target == modal) modal.style.display = 'none'; };
