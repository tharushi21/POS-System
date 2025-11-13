export default class Item {
    constructor(id, name, qty, price) {
      this._id = id
      this._name = name
      this._qty = qty
      this._price = price
    }
  
    // --- id ---
    get id() {
      return this._id
    }
    set id(id) {
      this._id = id
    }
  
    // --- name ---
    get name() {
      return this._name
    }
    set name(name) {
      this._name = name
    }
  
    // --- qty ---
    get qty() {
      return this._qty
    }
    set qty(qty) {
      this._qty = qty
    }
  
    // --- price ---
    get price() {
      return this._price
    }
    set price(price) {
      this._price = price
    }
  }
  