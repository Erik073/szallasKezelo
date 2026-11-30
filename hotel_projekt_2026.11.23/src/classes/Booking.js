export default class Booking {
  #id
  #guestName
  #roomNumber
  #checkIn
  #checkOut
  #guestsCount

  constructor(guestName, roomNumber, checkIn, checkOut, guestsCount, id = null) {
    this.setId(id)
    this.setGuestName(guestName)
    this.setRoomNumber(roomNumber)
    this.setCheckIn(checkIn)
    this.setCheckOut(checkOut)
    this.setGuestsCount(guestsCount)

    this.setId = this.setId.bind(this)
    this.setGuestName = this.setGuestName.bind(this)
    this.setRoomNumber = this.setRoomNumber.bind(this)
    this.setCheckIn = this.setCheckIn.bind(this)
    this.setCheckOut = this.setCheckOut.bind(this)
    this.setGuestsCount = this.setGuestsCount.bind(this)

    this.getId = this.getId.bind(this)
    this.getGuestName = this.getGuestName.bind(this)
    this.getRoomNumber = this.getRoomNumber.bind(this)
    this.getCheckIn = this.getCheckIn.bind(this)
    this.getCheckOut = this.getCheckOut.bind(this)
    this.getGuestsCount = this.getGuestsCount.bind(this)
  }

  setId(id) {
    this.#id = id || Date.now() + Math.floor(Math.random() * 1000)
  }

  setGuestName(guestName) {
    this.#guestName = guestName
  }

  setRoomNumber(roomNumber) {
    this.#roomNumber = Number(roomNumber)
  }

  setCheckIn(checkIn) {
    this.#checkIn = checkIn
  }

  setCheckOut(checkOut) {
    this.#checkOut = checkOut
  }

  setGuestsCount(guestsCount) {
    this.#guestsCount = Number(guestsCount)
  }

  getId() {
    return this.#id
  }

  getGuestName() {
    return this.#guestName
  }

  getRoomNumber() {
    return this.#roomNumber
  }

  getCheckIn() {
    return this.#checkIn
  }

  getCheckOut() {
    return this.#checkOut
  }

  getGuestsCount() {
    return this.#guestsCount
  }
}