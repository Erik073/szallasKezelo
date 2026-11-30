import { defineStore } from "pinia";
import Room from "../classes/Room";
import Booking from "../classes/Booking";
import { ref } from "vue";

export const hotelState = defineStore("hotelState", () => {
    const rooms = ref([
        new Room(101, "egyágyas", 1, 15000),
        new Room(102, "egyágyas", 1, 16000),
        new Room(103, "kétágyas", 2, 25000),
        new Room(104, "kétágyas", 2, 26000),
        new Room(201, "kétágyas", 2, 28000),
        new Room(202, "kétágyas", 3, 32000),
        new Room(301, "lakosztály", 4, 45000),
        new Room(302, "lakosztály", 5, 55000)
    ])

    const bookings = ref([
        new Booking("Kiss János", 303, "2026-12-01", "2026-12-04", 1, 1),
        new Booking("Nagy Anna", 203, "2026-12-02", "2026-12-05", 2, 2),
        new Booking("Szabó Péter", 369, "2026-12-03", "2026-12-07", 4, 3),
        new Booking("Tóth Eszter", 204, "2026-12-05", "2026-12-08", 1, 4),
        new Booking("Varga Gábor", 305, "2026-12-10", "2026-12-12", 2, 5)
    ])

    function getRooms() {
        return rooms.value
    }

    function getBookings() {
        return bookings.value
    }

    function validateBooking(guestName, roomNumber, checkIn, checkOut, guestsCount, ignoreBookingId = null) {
        if (!guestName || !roomNumber || !checkIn || !checkOut || !guestsCount) {
            return "Minden mező kitöltése kötelező!"
        }

        if (checkIn >= checkOut) {
            return "Az érkezés dátuma korábbi kell legyen a távozásénál!"
        }

        let selectedRoom = null
        for (let i = 0; i < rooms.value.length; i++) {
            if (rooms.value[i].getRoomNumber() == roomNumber) {
                selectedRoom = rooms.value[i]
                break
            }
        }

        if (!selectedRoom) {
            return "A kiválasztott szoba nem létezik!"
        }

        if (Number(guestsCount) > selectedRoom.getCapacity()) {
            return `A szoba maximális férőhelye: ${selectedRoom.getCapacity()} fő!`
        }

        for (let i = 0; i < bookings.value.length; i++) {
            const b = bookings.value[i]
            if (ignoreBookingId !== null && b.getId() == ignoreBookingId) {
                continue
            }

            if (b.getRoomNumber() == roomNumber) {
                if (checkIn < b.getCheckOut() && checkOut > b.getCheckIn()) {
                    return "A szoba ebben az időszakban már foglalt!"
                }
            }
        }

        return null
    }

    function addBooking(guestName, roomNumber, checkIn, checkOut, guestsCount) {
        const error = validateBooking(guestName, roomNumber, checkIn, checkOut, guestsCount)
        if (error) {
            return { success: false, message: error }
        }

        const newBooking = new Booking(guestName, roomNumber, checkIn, checkOut, guestsCount)
        bookings.value.push(newBooking)
        bookings.value = [...bookings.value]
        return { success: true, message: "Foglalás sikeresen rögzítve!" }
    }

    function updateBooking(id, guestName, roomNumber, checkIn, checkOut, guestsCount) {
        const error = validateBooking(guestName, roomNumber, checkIn, checkOut, guestsCount, id)
        if (error) {
            return { success: false, message: error }
        }

        for (let i = 0; i < bookings.value.length; i++) {
            const b = bookings.value[i]
            if (b.getId() == id) {
                b.setGuestName(guestName)
                b.setRoomNumber(roomNumber)
                b.setCheckIn(checkIn)
                b.setCheckOut(checkOut)
                b.setGuestsCount(guestsCount)
                break
            }
        }
        bookings.value = [...bookings.value]
        return { success: true, message: "Foglalás sikeresen módosítva!" }
    }

    function deleteBooking(id) {
        bookings.value = bookings.value.filter(b => b.getId() != id)
    }

    function isRoomAvailable(roomNumber, checkIn, checkOut) {
        if (!checkIn || !checkOut) return true
        for (let i = 0; i < bookings.value.length; i++) {
            const b = bookings.value[i]
            if (b.getRoomNumber() == roomNumber) {
                if (checkIn < b.getCheckOut() && checkOut > b.getCheckIn()) {
                    return false 
                }
            }
        }
        return true 
    }

    function getFilteredRooms(roomType = "összes", onlyAvailable = false, checkIn = "", checkOut = "") {
        return rooms.value.filter(r => {
            const typeMatch = roomType === "összes" || r.getType() === roomType
            const availableMatch = !onlyAvailable || isRoomAvailable(r.getRoomNumber(), checkIn, checkOut)
            return typeMatch && availableMatch
        })
    }

    function getFilteredBookings(guestSearch = "") {
        return bookings.value
            .filter(b => b.getGuestName().toLowerCase().includes(guestSearch.toLowerCase()))
            .sort((a, b) => a.getCheckIn().localeCompare(b.getCheckIn()))
    }

    return {getRooms,getBookings,addBooking,updateBooking,deleteBooking,isRoomAvailable,getFilteredRooms,getFilteredBookings
    }
})