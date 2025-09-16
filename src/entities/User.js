export class User {
  constructor(data) {
    this.id = data.id
    this.name = data.name
    this.email = data.email
    this.avatar = data.avatar
  }

  static fromJSON(json) {
    return new User(json)
  }
}