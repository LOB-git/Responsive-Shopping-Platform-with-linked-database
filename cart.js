document.addEventListener('DOMContentLoaded', () => {
    // This function runs when the DOM is fully loaded.

    // Check if we are on the cart page and then display the cart
    if (document.getElementById('cartItems')) {
        displayCart();
    }

    // Check if we are on the checkout page and display the summary
    if (document.getElementById('orderSummaryItems')) {
        displayCheckoutSummary();
        const checkoutForm = document.getElementById('checkoutForm');
        if (checkoutForm) {
            checkoutForm.addEventListener('submit', (event) => {
                event.preventDefault(); // Prevent the form from submitting the traditional way
                // Here you would typically process payment
                // For now, we'll simulate success
                clearCart();
                window.location.href = 'order-confirmation.html';
            });
        }
    }

    // Update the cart icon count on all pages
    updateCartIcon();
});

function addToCart(button) {
    const card = button.closest('.card');
    const product = {
        id: card.dataset.id,
        name: card.querySelector('.card-title').textContent,
        price: parseFloat(card.querySelector('.card-text').textContent.replace('$', '')),
        image: card.querySelector('.card-img-top').src,
    };

    let cart = JSON.parse(localStorage.getItem('shoppingCart')) || [];
    let existingProduct = cart.find(item => item.id === product.id);

    if (existingProduct) {
        existingProduct.quantity += 1;
    } else {
        product.quantity = 1;
        cart.push(product);
    }

    localStorage.setItem('shoppingCart', JSON.stringify(cart));
    updateCartIcon();
    window.location.href = 'cart.html';
}

function displayCart() {
    const cart = JSON.parse(localStorage.getItem('shoppingCart')) || [];
    const cartItemsContainer = document.getElementById('cartItems');
    const cartSummary = document.getElementById('cartSummary');
    const cartContainer = document.getElementById('cartContainer');

    if (cart.length === 0) {
        cartContainer.innerHTML = '<p class="text-center">Your cart is currently empty.</p>';
        return;
    }

    cartItemsContainer.innerHTML = '';
    let subtotal = 0;

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;
        const cartItemRow = document.createElement('tr');
        cartItemRow.innerHTML = `
            <td>
                <div class="d-flex align-items-center">
                    <img src="${item.image}" alt="${item.name}" style="width: 100px;">
                    <div class="ms-3">
                        <p class="fw-bold mb-1">${item.name}</p>
                    </div>
                </div>
            </td>
            <td>$${item.price.toFixed(2)}</td>
            <td><input type="number" class="form-control" value="${item.quantity}" style="width: 70px;" onchange="updateQuantity('${item.id}', this.value)"></td>
            <td>$${itemTotal.toFixed(2)}</td>
            <td><button class="btn btn-sm btn-danger" onclick="removeFromCart('${item.id}')"><i class="bi bi-trash"></i></button></td>
        `;
        cartItemsContainer.appendChild(cartItemRow);
    });

    document.getElementById('subtotalAmount').textContent = `$${subtotal.toFixed(2)}`;
}

function removeFromCart(productId) {
    let cart = JSON.parse(localStorage.getItem('shoppingCart')) || [];
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('shoppingCart', JSON.stringify(cart));
    displayCart();
    updateCartIcon();
}

function updateQuantity(productId, quantity) {
    let cart = JSON.parse(localStorage.getItem('shoppingCart')) || [];
    const product = cart.find(item => item.id === productId);
    const newQuantity = parseInt(quantity);

    if (product && newQuantity > 0) {
        product.quantity = newQuantity;
    } else if (product && newQuantity <= 0) {
        // If quantity is 0 or less, remove the item
        cart = cart.filter(item => item.id !== productId);
    }

    localStorage.setItem('shoppingCart', JSON.stringify(cart));
    displayCart();
    updateCartIcon();
}

function updateCartIcon() {
    const cart = JSON.parse(localStorage.getItem('shoppingCart')) || [];
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartIcon = document.querySelector('.bi-cart');

    if (cartIcon) {
        let countBadge = cartIcon.querySelector('.cart-item-count');
        if (!countBadge) {
            countBadge = document.createElement('span');
            countBadge.className = 'cart-item-count badge bg-danger rounded-pill position-absolute top-0 start-100 translate-middle';
            cartIcon.classList.add('position-relative');
            cartIcon.appendChild(countBadge);
        }
        countBadge.textContent = totalItems;
        countBadge.style.display = totalItems > 0 ? 'block' : 'none';
    }
}

function displayCheckoutSummary() {
    const cart = JSON.parse(localStorage.getItem('shoppingCart')) || [];
    const summaryItemsContainer = document.getElementById('orderSummaryItems');
    const summaryCartCount = document.getElementById('summaryCartCount');
    const summaryTotalAmount = document.getElementById('summaryTotalAmount');

    summaryItemsContainer.innerHTML = '';
    let total = 0;
    let totalItems = 0;

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        totalItems += item.quantity;
        const summaryItem = document.createElement('li');
        summaryItem.className = 'list-group-item d-flex justify-content-between lh-sm';
        summaryItem.innerHTML = `
            <div>
                <h6 class="my-0">${item.name} (x${item.quantity})</h6>
            </div>
            <span class="text-muted">$${itemTotal.toFixed(2)}</span>
        `;
        summaryItemsContainer.appendChild(summaryItem);
    });

    summaryCartCount.textContent = totalItems;
    summaryTotalAmount.textContent = `$${total.toFixed(2)}`;
}

function clearCart() {
    localStorage.removeItem('shoppingCart');
    updateCartIcon();
}