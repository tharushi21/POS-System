import { item_array } from "../db/DB.js"
import Item from "../model/Item.js"

const cleanItemForm = () => {
  $("#item-id").val("")
  $("#item-name").val("")
  $("#item-qty").val("")
  $("#item-price").val("")
}
const item = new Item("I001", "Soap", "12", "100")
const item1 = new Item("I002", "Mango", "12", "102")
const item3 = new Item("i003", "Suger", "24", "100")
// const cusromer4 = new Customer("C004", "Shadeera", "Galle", "2000")
// const cusromer5 = new Customer("C005", "Shadeera", "Galle", "2000")
// const cusromer6 = new Customer("C006", "Shadeera", "Galle", "2000")

item_array.push(item)
item_array.push(item1)
item_array.push(item3)
const loadItemTable = () => {
  $("#item-table-body").empty()
  item_array.forEach((item, index) => {
    const dataRow = `
      <tr>
        <td>${item.id}</td>
        <td>${item.name}</td>
        <td>${item.qty}</td>
        <td>${item.price}</td>
        <td>
          <button class="btn btn-warning btn-item-edit" data-index="${index}">Edit</button>
          <button class="btn btn-danger btn-item-delete" data-index="${index}">Delete</button>
        </td>
      </tr>
    `
    $("#item-table-body").append(dataRow)
  })
}

// ✅ Add item modal open
$("#button-item-modal-open").on("click", () => {
  cleanItemForm()
  $("#item-modal-title").text("Add Item")
  $("#btn-item-save").text("Save")

  const modal = new bootstrap.Modal(document.getElementById("item-form-modal"))
  modal.show()
})

// ✅ Save or Update
$("#btn-item-save").on("click", (e) => {
  e.preventDefault()

  const item_id = $("#item-id").val()
  const item_name = $("#item-name").val()
  const item_qty = $("#item-qty").val()
  const item_price = $("#item-price").val()

  if (!item_id || !item_name || !item_qty || !item_price) {
    alert("Please fill all fields")
    return
  }

  const editIndex = $("#item-form-modal").data("editIndex")

  if (editIndex !== undefined) {
    item_array[editIndex] = new Item(item_id, item_name, item_qty, item_price)
    $("#item-form-modal").removeData("editIndex")
  } else {
    const newItem = new Item(item_id, item_name, item_qty, item_price)
    item_array.push(newItem)
  }

  loadItemTable()
  cleanItemForm()

  const modalEl = document.getElementById("item-form-modal")
  const modal = bootstrap.Modal.getInstance(modalEl)
  modal.hide()
})

// ✅ Edit Button
$(document).on("click", ".btn-item-edit", function () {
  const index = $(this).data("index")
  const item = item_array[index]

  $("#item-id").val(item.id)
  $("#item-name").val(item.name)
  $("#item-qty").val(item.qty)
  $("#item-price").val(item.price)

  $("#item-form-modal").data("editIndex", index)
  $("#item-modal-title").text("Edit Item")
  $("#btn-item-save").text("Update")

  const modal = new bootstrap.Modal(document.getElementById("item-form-modal"))
  modal.show()
})

// ✅ Delete Button
$(document).on("click", ".btn-item-delete", function () {
  const index = $(this).data("index")
  const res = confirm("Are you sure you want to delete this item?")
  if (res) {
    item_array.splice(index, 1)
    loadItemTable()
  }
})

loadItemTable()
