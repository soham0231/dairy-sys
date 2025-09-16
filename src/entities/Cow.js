import cowSchema from './cow.json'

export class Cow {
  constructor(data) {
    this.tag_id = data.tag_id
    this.name = data.name
    this.breed = data.breed
    this.dateOfBirth = data.dateOfBirth ? new Date(data.dateOfBirth) : null
    this.gender = data.gender
    this.status = data.status
    this.purchaseDate = data.purchaseDate ? new Date(data.purchaseDate) : null
    this.purchasePrice = data.purchasePrice
  }

  static fromJSON(json) {
    return new Cow(json)
  }

  // Get the schema for validation
  static get schema() {
    return cowSchema
  }

  // Helper methods
  getAge() {
    if (!this.dateOfBirth) return null
    const today = new Date()
    const birthDate = new Date(this.dateOfBirth)
    let age = today.getFullYear() - birthDate.getFullYear()
    const m = today.getMonth() - birthDate.getMonth()
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      age--
    }
    return age
  }
}