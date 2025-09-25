const serviceNav = document.getElementById('serviceNav');

serviceNav.addEventListener('click', function(e) {
  const dropdown = this.parentNode;
  const isOpen = dropdown.classList.contains('open');

  if (!isOpen) {
    // First click: open dropdown, prevent navigation
    e.preventDefault();
    // Close other open dropdowns
    document.querySelectorAll('.dropdown.open').forEach(el => el.classList.remove('open'));
    dropdown.classList.add('open');
  } else {
    // Dropdown is open: allow normal navigation to service.html
    // So no e.preventDefault() here
    // The page will navigate as usual
  }
});

// Close dropdown when clicking outside
document.addEventListener('click', function(e) {
  const dropdown = document.querySelector('.dropdown.open');
  if (!dropdown) return;

  if (!dropdown.contains(e.target) && e.target !== serviceNav) {
    dropdown.classList.remove('open');
  }
});

 // Cart popup logic
  const cartPopup = document.getElementById('cartPopupOverlay');
  document.getElementById('cartLink').onclick = function(e) {
    e.preventDefault();
    cartPopup.style.display = "flex";
  };
  document.getElementById('closeCart').onclick = function() {
    cartPopup.style.display = "none";
  };

  // Sample quantity and amount logic
  let qty = 1;
  let baseAmount = 109;
  document.getElementById('increaseQty').onclick = function() {
    qty++;
    updateCart();
  };
  document.getElementById('decreaseQty').onclick = function() {
    if(qty > 1) qty--;
    updateCart();
  };
  function updateCart() {
    document.getElementById('cartQty').innerText = qty;
    let amount = baseAmount * qty;
    document.getElementById('cartAmount').innerText = amount;
    let deficit = Math.max(0, 200 - amount);
    document.getElementById('visitAlert').textContent = deficit === 0 ?
      "No visitation fees!" :
      `Add ₹${deficit} more to save on visitation fees`;
  }
  updateCart();

  // Book now demo
 

  document.getElementById('payNowBtn').onclick = function(e) {
  e.preventDefault();
  document.getElementById('paySuccessPopup').style.display = 'flex';
};
document.getElementById('payBackBtn').onclick = function() {
  document.getElementById('paySuccessPopup').style.display = 'none';
};
