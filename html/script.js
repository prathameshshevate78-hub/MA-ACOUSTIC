function loadCart() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let cartItems = document.getElementById("cartItems");
    let totalAmount = 0;

    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML = `
            <tr>
                <td colspan="5">Your cart is empty</td>
            </tr>
        `;
        document.getElementById("total").innerHTML = "Total: ₹0";
        return;
    }

    cart.forEach((item, index) => {
        let itemTotal = item.productPrice * item.quantity;
        totalAmount += itemTotal;

        cartItems.innerHTML += `
            <tr>
                <td>${item.productName}</td>
                <td>₹${item.productPrice}</td>
                <td>${item.quantity}</td>
                <td>₹${itemTotal}</td>
                <td>
                    <button onclick="removeItem(${index})">Remove</button>
                </td>
            </tr>
        `;
    });

    document.getElementById("total").innerHTML =
        "<strong>Total: ₹" + totalAmount + "</strong>";
}

function removeItem(index) {
    let cart = JSON.parse(localStorage.getItem("cart"));
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    loadCart();
}
