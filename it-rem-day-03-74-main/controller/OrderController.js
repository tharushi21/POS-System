import Order from "../model/Order.js";
import { customer_array } from "../db/DB.js";
import { item_array } from "../db/DB.js";

let orderDetails = [];

// ===== Load Customer Dropdown =====
function loadCustomerDropdown() {
    const select = document.getElementById("order-customer");
    select.innerHTML = `<option value="" disabled selected>Select Customer</option>`;
    customer_array.forEach(c => {
        select.innerHTML += `<option value="${c.id}">${c.id} - ${c.name}</option>`;
    });
}

// ===== Load Item Dropdown =====
function loadItemDropdown() {
    const select = document.getElementById("order-item");
    select.innerHTML = `<option value="" disabled selected>Select Item</option>`;

    item_array.forEach(i => {
        // Disable item if stock is 0
        const disabled = i.quentity === 0 ? "disabled" : "";
        select.innerHTML += `<option value="${i.id}" ${disabled}>${i.id} - ${i.name} (Available: ${i.quentity})</option>`;
    });
}

// ===== Show Selected Item Details =====
document.getElementById("order-item").addEventListener("change", (e) => {
    const itemId = e.target.value;
    const item = item_array.find(i => i.id === itemId);
    if (item) {
        document.getElementById("order-qty").value = 1; // reset quantity
        console.log(`Selected Item: ${item.name}, Price: ${item.price}, Available: ${item.quentity}`);
    }
});

// ===== Add Item to Order =====
document.getElementById("btn-add-to-order").addEventListener("click", () => {
    const itemId = document.getElementById("order-item").value;
    const qty = parseInt(document.getElementById("order-qty").value);

    if (!itemId || qty <= 0) return alert("Select an item and valid quantity!");

    const item = item_array.find(i => i.id === itemId);
    if (!item || item.quentity < qty) return alert("Insufficient stock!");

    // Check if item already in order
    const existingOrder = orderDetails.find(od => od.id === item.id);
    if (existingOrder) {
        // Update quantity
        if (item.quentity < qty) return alert("Insufficient stock to increase quantity!");
        existingOrder.qty += qty;
    } else {
        orderDetails.push({
            id: item.id,
            name: item.name,
            price: item.price,
            qty
        });
    }

    item.quentity -= qty; // reduce stock
    updateOrderTable();
    loadItemDropdown(); // refresh dropdown
    document.getElementById("order-item").value = ""; // clear selection
});

// ===== Update Order Table =====
function updateOrderTable() {
    const tbody = document.getElementById("order-table-body");
    tbody.innerHTML = "";
    let grandTotal = 0;

    orderDetails.forEach((od, index) => {
        const total = od.qty * od.price;
        grandTotal += total;
        tbody.innerHTML += `
            <tr>
                <td>${od.id}</td>
                <td>${od.name}</td>
                <td>${od.qty}</td>
                <td>${od.price}</td>
                <td>${total}</td>
                <td><button class="btn btn-danger btn-sm" onclick="deleteOrderItem(${index})">Delete</button></td>
            </tr>
        `;
    });

    document.getElementById("grand-total").textContent = grandTotal;
}

// ===== Delete Order Item =====
window.deleteOrderItem = function(index) {
    const od = orderDetails[index];
    const item = item_array.find(i => i.id === od.id);
    if (item) item.quentity += od.qty; // restore stock
    orderDetails.splice(index, 1);
    updateOrderTable();
    loadItemDropdown();
}

// ===== Place Order =====
document.getElementById("btn-place-order").addEventListener("click", () => {
    const orderId = document.getElementById("order-id").value.trim();
    const customerId = document.getElementById("order-customer").value;

    if (!orderId) return alert("Enter Order ID!");
    if (!customerId) return alert("Select Customer!");
    if (orderDetails.length === 0) return alert("Add items to the order!");

    const date = new Date().toLocaleString();
    const total = orderDetails.reduce((sum, od) => sum + od.price * od.qty, 0);

    const order = new Order(orderId, date, customerId, total, orderDetails);

    alert(`✅ Order ${order.orderId} placed successfully!`);

    // Reset form
    orderDetails = [];
    document.getElementById("order-id").value = "";
    document.getElementById("order-customer").value = "";
    document.getElementById("order-qty").value = 1;
    document.getElementById("order-item").value = "";
    updateOrderTable();
    loadItemDropdown();
});

// ===== Initialize Dropdowns =====
loadCustomerDropdown();
loadItemDropdown();
