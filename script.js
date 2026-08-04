document.addEventListener("DOMContentLoaded", () => {

const items = document.querySelectorAll(".item");

window.addEventListener("scroll",()=>{
items.forEach(item=>{
const top=item.getBoundingClientRect().top;
const visible=window.innerHeight-100;

if(top<visible){
item.classList.add("visible");
}
});
});

const modal=document.getElementById("modal");
const modalImg=document.getElementById("modal-img");

document.querySelectorAll(".item img").forEach(img=>{
img.onclick=function(){
modal.style.display="flex";
modalImg.src=this.src;
}
});

modal.onclick=function(){
modal.style.display="none";
}

let carrito = [];

// Elementos
const cartPanel = document.getElementById('cart-panel');
const cartOverlay = document.getElementById('cart-overlay');
const cartCount = document.getElementById('cart-count');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');

// Abrir carrito
document.getElementById('cart-icon').onclick = () => {
    cartPanel.classList.add('active');
    cartOverlay.classList.add('active');
};

document.getElementById('close-cart').onclick = cerrarCarrito;
cartOverlay.onclick = cerrarCarrito;

function cerrarCarrito() {
    cartPanel.classList.remove('active');
    cartOverlay.classList.remove('active');
}

// Agregar productos
document.addEventListener('click', (e) => {
    const btn = e.target.closest('.btn-add');

if (btn) {
    const nombre = btn.getAttribute('data-nombre');
    const precio = parseInt(btn.getAttribute('data-precio'));

    carrito.push({ nombre, precio });
    actualizarCarritoUI();

    cartPanel.classList.add('active');
    cartOverlay.classList.add('active');
}
});

// Actualizar carrito
function actualizarCarritoUI() {
    cartItemsContainer.innerHTML = "";
    let total = 0;

    carrito.forEach((prod, index) => {
        total += prod.precio;
        cartItemsContainer.innerHTML += `
            <div class="cart-item-card">
                <div>
                    <strong>${prod.nombre}</strong><br>
                    <small>$${prod.precio.toLocaleString()}</small>
                </div>
                <button onclick="eliminarDelCarrito(${index})" style="border:none; background:none; color:red; cursor:pointer;">✕</button>
            </div>
        `;
    });

    cartCount.innerText = carrito.length;
    cartTotal.innerText = `$${total.toLocaleString()}`;
}

// Eliminar producto
window.eliminarDelCarrito = (index) => {
    carrito.splice(index, 1);
    actualizarCarritoUI();
};

// ✅ BOTÓN WHATSAPP 
document.addEventListener("click", function(e){

    if(e.target && e.target.id === "checkout-btn"){

        if (carrito.length === 0) {
            alert("El carrito está vacío");
            return;
        }

        let mensaje = "Hola, quiero hacer el siguiente pedido:\n\n";
        let total = 0;

        carrito.forEach(prod => {
            mensaje += "- " + prod.nombre + " ($" + prod.precio.toLocaleString() + ")\n";
            total += prod.precio;
        });

        mensaje += "\nTotal: $" + total.toLocaleString();

       const numero = "573245904374";

const url = "https://api.whatsapp.com/send?phone=" + numero + "&text=" + encodeURIComponent(mensaje);

    console.log(url); // 👈 VERIFICAR

window.open(url, "_blank");

    }






    
});

});
