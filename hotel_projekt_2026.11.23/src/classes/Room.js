export default class Room{
    #roomNumber
    #type
    #capacity
    #price


  constructor(roomNumber, type, capacity, price) {
    this.setRoomNumber(roomNumber)
    this.setType(type)
    this.setCapacity(capacity)
    this.setPrice(price)

    this.setRoomNumber = this.setRoomNumber.bind(this)
    this.setType = this.setType.bind(this)
    this.setCapacity = this.setCapacity.bind(this)
    this.setPrice = this.setPrice.bind(this)

    this.getRoomNumber = this.getRoomNumber.bind(this)
    this.getType = this.getType.bind(this)
    this.getCapacity = this.getCapacity.bind(this)
    this.getPrice = this.getPrice.bind(this)
        
  }

  setRoomNumber(roomNumber){
    this.#roomNumber = roomNumber
  }

  setType(type){
    this.#type = type
  }

  setCapacity(capacity){
    this.#capacity = capacity
  }

  setPrice(price){
    this.#price = price
  }

  getRoomNumber(){
    return this.#roomNumber
  }

  getType(){
    return this.#type
  }

  getCapacity(){
    return this.#capacity
  }

  getPrice(){
    return this.#price
  }
}