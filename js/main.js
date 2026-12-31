
let cart = [];

function addToCart(name, price) {
  cart.push({ name, price });
  updateCartUI();
  alert(`Đã thêm "${name}" vào giỏ hàng!`);
}

function updateCartUI() {
  const countEl = document.getElementById('cart-count');
  if (countEl) countEl.textContent = cart.length;
}

function openCart() {
  const modal = document.getElementById('cart-modal');
  const list = document.getElementById('cart-items');
  const totalEl = document.getElementById('cart-total');

  list.innerHTML = '';
  let total = 0;

  if (cart.length === 0) {
    list.innerHTML = '<p>Giỏ hàng đang trống.</p>';
  } else {
    cart.forEach((item, index) => {
      total += item.price;
      list.innerHTML += `
        <div class="cart-item">
          <span>${item.name}</span>
          <span>${item.price.toLocaleString('vi-VN')}đ <button onclick="removeItem(${index})" style="margin-left:8px;color:red;border:none;background:none;cursor:pointer;">X</button></span>
        </div>`;
    });
  }

  totalEl.textContent = total.toLocaleString('vi-VN') + 'đ';
  modal.style.display = 'flex';
}

function closeCart() {
  document.getElementById('cart-modal').style.display = 'none';
}

function removeItem(index) {
  cart.splice(index, 1);
  updateCartUI();
  openCart();
}

function checkout() {
  if (cart.length === 0) {
    alert('Giỏ hàng đang trống!');
    return;
  }
  alert('Đặt hàng thành công! Cảm ơn bạn đã mua sắm tại ShoeStore.');
  cart = [];
  updateCartUI();
  closeCart();
}

function sendContact(event) {
  event.preventDefault();
  alert('Cảm ơn bạn đã liên hệ! Chúng tôi sẽ phản hồi sớm nhất.');
  event.target.reset();
}
