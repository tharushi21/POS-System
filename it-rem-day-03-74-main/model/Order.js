export default class Order {
  constructor(orderId, date, customerId, total, orderDetails) {
    this._orderId = orderId;
    this._date = date;
    this._customerId = customerId;
    this._total = total;
    this._orderDetails = orderDetails; // array of OrderDetails
  }

  get orderId() { return this._orderId }
  get date() { return this._date }
  get customerId() { return this._customerId }
  get total() { return this._total }
  get orderDetails() { return this._orderDetails }
}
