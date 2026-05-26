document.addEventListener('DOMContentLoaded', function() {
    
    var cartPrices = [];
    var totalCost = 0;

    var searchInput = document.querySelector('.search-box input');
    var searchButton = document.querySelector('.search-box button');
    var allProductCards = document.querySelectorAll('.card');

    var cartButton = document.getElementById('cartBtn');
    var cartDrawer = document.getElementById('cartDrawer');
    var closeDrawerButton = document.querySelector('.close-drawer');
    var cartItemsContainer = document.getElementById('cartItemsContainer');
    var cartTotalSpan = document.getElementById('cartTotal');
    var cartCountSpan = document.getElementById('cart-count');

    var signInButton = document.getElementById('signInBtn');
    var loginModal = document.getElementById('loginModal');
    var closeLoginButton = document.querySelector('.close-login');
    var loginForm = document.getElementById('loginForm');

    searchButton.addEventListener('click', function() {
        var searchText = searchInput.value.toLowerCase().trim();

        for (var i = 0; i < allProductCards.length; i++) {
            var currentCard = allProductCards[i];
            var productTitle = currentCard.querySelector('h3').innerText.toLowerCase();

            if (productTitle.includes(searchText)) {
                currentCard.style.display = ''; 
            } else {
                currentCard.style.display = 'none'; 
            }
        }
    });

    cartButton.addEventListener('click', function(event) {
        event.preventDefault();
        cartDrawer.classList.add('open');
    });

    closeDrawerButton.addEventListener('click', function() {
        cartDrawer.classList.remove('open');
    });

    var allAddButtons = document.querySelectorAll('.add-to-cart-btn');

    for (var k = 0; k < allAddButtons.length; k++) {
        var currentButton = allAddButtons[k];

        currentButton.addEventListener('click', function(event) {
            var clickedButton = event.target;
            var cardElement = clickedButton.closest('.card');
            
            var itemName = cardElement.getAttribute('data-name');
            var itemPrice = parseInt(cardElement.getAttribute('data-price'));

            if (cartPrices.length === 0) {
                cartItemsContainer.innerHTML = '';
            }

            cartPrices.push(itemPrice);
            cartCountSpan.innerText = cartPrices.length;

            totalCost = totalCost + itemPrice;
            cartTotalSpan.innerText = totalCost.toLocaleString();

            var itemHtml = '<div class="cart-item"><div><h4>' + itemName + '</h4><small>₹' + itemPrice.toLocaleString() + '</small></div></div>';
            
            cartItemsContainer.innerHTML = cartItemsContainer.innerHTML + itemHtml;
            cartDrawer.classList.add('open');
        });
    }

    signInButton.addEventListener('click', function(event) {
        event.preventDefault();
        loginModal.style.display = 'block'; 
    });

    closeLoginButton.addEventListener('click', function() {
        loginModal.style.display = 'none'; 
    });

    window.addEventListener('click', function(event) {
        if (event.target === loginModal) {
            loginModal.style.display = 'none';
        }
    });

    loginForm.addEventListener('submit', function(event) {
        event.preventDefault(); 
        
        var userEmail = loginForm.querySelector('input[type="email"]').value;
        alert('Logged in successfully as: ' + userEmail);
        
        loginModal.style.display = 'none'; 
        loginForm.reset(); 
    });

});