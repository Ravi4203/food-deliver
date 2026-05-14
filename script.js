// Live Cart System

let cart = [];

document.addEventListener('DOMContentLoaded', () => {
    const cartBtn = document.querySelector('.cart-btn');
    const cartModal = document.getElementById('cartModal');
    const closeCartBtn = document.getElementById('closeCartBtn');
    const cartItemsContainer = document.getElementById('cartItemsContainer');
    const cartTotalValue = document.getElementById('cartTotalValue');
    const checkoutBtn = document.getElementById('checkoutBtn');
    const cartCount = document.querySelector('.cart-count');

    // Toggle Cart Modal
    cartBtn.addEventListener('click', () => {
        cartModal.classList.add('active');
        renderCart();
    });

    closeCartBtn.addEventListener('click', () => {
        cartModal.classList.remove('active');
    });

    // Close on overlay click
    cartModal.addEventListener('click', (e) => {
        if (e.target === cartModal) {
            cartModal.classList.remove('active');
        }
    });

    // Add to Cart from main menu or demo widget
    document.querySelectorAll('.add-to-cart-btn, .demo-add-to-cart-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            let itemContainer = e.target.closest('.menu-item') || e.target.closest('.demo-item');
            const name = itemContainer.querySelector('h3').innerText;
            const priceStr = itemContainer.querySelector('.price').innerText;
            const price = parseInt(priceStr.replace('₹', '').trim());
            
            cart.push({ id: Date.now(), name, price });
            updateCartCount();
            
            // Optional: Show brief visual feedback on button
            const originalText = btn.innerHTML;
            btn.innerHTML = '<i class="fas fa-check"></i>';
            btn.style.background = '#4CAF50';
            setTimeout(() => {
                btn.innerHTML = originalText;
                btn.style.background = '';
            }, 1000);
        });
    });

    // Render Cart
    function renderCart() {
        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<div class="empty-cart-msg">Your cart is empty</div>';
            cartTotalValue.innerText = '₹0';
            checkoutBtn.disabled = true;
            return;
        }

        cartItemsContainer.innerHTML = '';
        let total = 0;

        cart.forEach((item, index) => {
            total += item.price;
            
            const cartItemHTML = `
                <div class="cart-item">
                    <div class="cart-item-info">
                        <h5>${item.name}</h5>
                        <span>₹${item.price}</span>
                    </div>
                    <button class="remove-item-btn" data-index="${index}">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            `;
            cartItemsContainer.insertAdjacentHTML('beforeend', cartItemHTML);
        });

        cartTotalValue.innerText = `₹${total}`;
        checkoutBtn.disabled = false;

        // Add event listeners to remove buttons
        document.querySelectorAll('.remove-item-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const itemIndex = e.target.closest('.remove-item-btn').dataset.index;
                cart.splice(itemIndex, 1);
                updateCartCount();
                renderCart();
            });
        });
    }

    function updateCartCount() {
        cartCount.innerText = cart.length;
    }

    // Checkout
    checkoutBtn.addEventListener('click', () => {
        cartItemsContainer.innerHTML = `
            <div class="checkout-success">
                <i class="fas fa-check-circle"></i>
                <h4>Order Placed Successfully!</h4>
                <p>Your delicious food is on the way.</p>
            </div>
        `;
        cartTotalValue.innerText = '₹0';
        checkoutBtn.disabled = true;
        cart = [];
        updateCartCount();
    });
});

// Demo App Tutorial Navigation
let currentDemoScreen = 0;
const totalDemoScreens = 3;

window.switchDemoScreen = function(index) {
    currentDemoScreen = index;
    updateDemoUI();
};

window.nextDemoScreen = function() {
    if (currentDemoScreen < totalDemoScreens - 1) {
        currentDemoScreen++;
        updateDemoUI();
    }
};

window.prevDemoScreen = function() {
    if (currentDemoScreen > 0) {
        currentDemoScreen--;
        updateDemoUI();
    }
};

function updateDemoUI() {
    const screens = document.querySelectorAll('.demo-app .demo-screen');
    const dots = document.querySelectorAll('.demo-app .demo-dot');
    const prevBtn = document.getElementById('demoPrevBtn');
    const nextBtn = document.getElementById('demoNextBtn');

    screens.forEach((screen, idx) => {
        if (idx === currentDemoScreen) {
            screen.classList.add('active');
            screen.classList.remove('exit-left');
            screen.style.transform = 'translateX(0)';
            screen.style.visibility = 'visible';
        } else if (idx < currentDemoScreen) {
            screen.classList.remove('active');
            screen.classList.add('exit-left');
            screen.style.transform = 'translateX(-100%)';
            screen.style.visibility = 'hidden';
        } else {
            screen.classList.remove('active', 'exit-left');
            screen.style.transform = 'translateX(100%)';
            screen.style.visibility = 'hidden';
        }
    });

    dots.forEach((dot, idx) => {
        dot.classList.toggle('active', idx === currentDemoScreen);
    });

    if (prevBtn && nextBtn) {
        prevBtn.style.visibility = currentDemoScreen === 0 ? 'hidden' : 'visible';
        if (currentDemoScreen === totalDemoScreens - 1) {
            nextBtn.style.visibility = 'hidden';
        } else {
            nextBtn.style.visibility = 'visible';
            nextBtn.innerText = currentDemoScreen === totalDemoScreens - 2 ? "Try It" : "Next";
        }
    }
}
