import { customer_array } from "../db/DB.js"
import Customer from "../model/Customer.js"

const cleanForm = () => {
  $("#customer-id").val("")
  $("#customer-name").val("")
  $("#customer-address").val("")
  $("#customer-salary").val("")
}
const cusromer = new Customer("C001", "Yasith", "Colombo", "1000")
const cusromer2 = new Customer("C002", "Kushi", "Anuradhapura", "1000")
const cusromer3 = new Customer("C003", "Hansaka", "Kandy", "1000")
// const cusromer4 = new Customer("C004", "Shadeera", "Galle", "2000")
// const cusromer5 = new Customer("C005", "Shadeera", "Galle", "2000")
// const cusromer6 = new Customer("C006", "Shadeera", "Galle", "2000")

customer_array.push(cusromer)
customer_array.push(cusromer2)
customer_array.push(cusromer3)
// customer_array.push(cusromer4)
// customer_array.push(cusromer5)
// customer_array.push(cusromer6)
const loadTable = () => {
  $("#customer-table-body").empty()
  customer_array.forEach((customer, index) => {
    const dataElement = `<tr>
      <td>${customer.id}</td>
      <td>${customer.name}</td>
      <td>${customer.address}</td>
      <td>${customer.salary}</td>
      <td>
        <button class="btn btn-warning btn-edit" data-index="${index}">Edit</button>
        <button class="btn btn-danger btn-delete" data-index="${index}">Delete</button>
      </td>
    </tr>`
    $("#customer-table-body").append(dataElement)
  })
}


// Edit Customer
$(document).on("click", ".btn-edit", function () {
  // alert("Edit button clicked")
  const index = $(this).data("index")
  const customer = customer_array[index]

  $("#customer-id").val(customer.id)
  $("#customer-name").val(customer.name)
  $("#customer-address").val(customer.address)
  $("#customer-salary").val(customer.salary)
  $("#edit-index").val(index)
  $("#btn-customer-save").text("Update")


  const modal = new bootstrap.Modal(document.getElementById("customer-form-modal"))
  modal.show()

  $("#customer-form-modal").click (()=>{
   $("#customer-modal-title").text("Add Customer")
  })

  $("#customer-form-modal").data("editIndex", index) 
  $("#customer-modal-title").text("Edit Customer") 
})


  // Delete Customer
$(document).on("click", ".btn-delete", function () {
  // alert("Delete button clicked")
  const index = $(this).data("index")
   const res = confirm("Are you sure,you want delete customer")
   if(res){
     customer_array.splice(index, 1)
      loadTable()
   }

 
})

$("#button-customer-modal-open").on("click", () => {
  cleanForm()
  $("#customer-modal-title").text("Add Customer") 
  $(".btn-customer-save").text("Save")

  const modal = new bootstrap.Modal(document.getElementById("customer-form-modal"))
  modal.show()
})


$("#btn-customer-save").on("click", (e) => {
  e.preventDefault()

  const customer_id = $("#customer-id").val()
  const customer_name = $("#customer-name").val()
  const customer_address = $("#customer-address").val()
  const customer_salary = $("#customer-salary").val()

  if (!customer_id || !customer_name || !customer_address || !customer_salary) {
    alert("Please fill all the fields")
    return
  }

  const editIndex = $("#customer-form-modal").data("editIndex")

  if (editIndex !== undefined) {
 
    customer_array[editIndex] = new Customer(
      customer_id,
      customer_name,
      customer_address,
      customer_salary
    )
    $("#customer-form-modal").removeData("editIndex") 
  } else {
    
    //regax
    // customer_array.lemgth +1 - new id
    const customer = new Customer(
      customer_id,
      customer_name,
      customer_address,
      customer_salary
    )
    customer_array.push(customer)
  }

  loadTable()
  cleanForm()
  // $("#customer-form-modal").modal("hide")
  const modal1E1= document.getElementById("customer-form-modal")
  const modal=bootstrap.Modal.getInstance(modal1E1)
  modal.hide()
})

loadTable()