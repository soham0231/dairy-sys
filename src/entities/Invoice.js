import invoiceSchema from './invoice.json'

export class Invoice {
  constructor(data) {
    this.id = data.id
    this.customerId = data.customerId
    this.date = data.date ? new Date(data.date) : null
    this.dueDate = data.dueDate ? new Date(data.dueDate) : null
    this.items = data.items || []
    this.totalAmount = data.totalAmount || 0
    this.status = data.status || 'pending'
    this.paidAmount = data.paidAmount || 0
    this.notes = data.notes || ''
  }

  static fromJSON(json) {
    return new Invoice(json)
  }

  // Get the schema for validation
  static get schema() {
    return invoiceSchema
  }

  // Helper methods
  isPaid() {
    return this.paidAmount >= this.totalAmount
  }

  getBalance() {
    return this.totalAmount - this.paidAmount
  }

  isOverdue() {
    if (!this.dueDate) return false
    return new Date() > new Date(this.dueDate) && !this.isPaid()
  }
}