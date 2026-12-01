<script setup>
import { computed } from 'vue';
import { hotelState } from '../state/state';

const store = hotelState();

const emit = defineEmits(['edit-booking']);

const formatDate = (dateString) => {
  if (!dateString) return '';
  const [year, month, day] = dateString.split('-');
  return `${year}.${month}.${day}.`;
};

const getNights = (checkIn, checkOut) => {
  const start = new Date(`${checkIn}T00:00:00`);
  const end = new Date(`${checkOut}T00:00:00`);
  const difference = end - start;
  return Number.isFinite(difference) ? Math.max(0, Math.round(difference / 86400000)) : 0;
};

const getStatus = (checkIn, checkOut) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const start = new Date(`${checkIn}T00:00:00`);
  const end = new Date(`${checkOut}T00:00:00`);

  if (today < start) return 'Közelgő';
  if (today >= end) return 'Befejezett';
  return 'Bent tartózkodik';
};

const bookings = computed(() => {
  return store.getFilteredBookings('').map((booking) => {
    const room = store.getRooms().find(
      (item) => item.getRoomNumber() === booking.getRoomNumber()
    );
    const nights = getNights(booking.getCheckIn(), booking.getCheckOut());
    const roomPrice = room ? room.getPrice() : 0;

    return {
      id: booking.getId(),
      guestName: booking.getGuestName(),
      contact: `${booking.getGuestsCount()} vendég`,
      roomNumber: booking.getRoomNumber(),
      roomType: room ? room.getType() : 'Ismeretlen szobatípus',
      checkIn: formatDate(booking.getCheckIn()),
      checkOut: formatDate(booking.getCheckOut()),
      nights,
      totalPrice: `${(roomPrice * nights).toLocaleString('hu-HU')} Ft`,
      status: getStatus(booking.getCheckIn(), booking.getCheckOut()),
    };
  });
});

const removeBooking = (id) => {
  store.deleteBooking(id);
};

const editBooking = (id) => {
  emit('edit-booking', id);
};

const getBadgeClass = (status) => {
  if (status === 'Bent tartózkodik') {
    return 'bg-success-subtle text-success border-success-subtle';
  }
  if (status === 'Közelgő') {
    return 'bg-warning-subtle text-warning-emphasis border-warning-subtle';
  }
  return 'bg-secondary-subtle text-secondary border-secondary-subtle';
};
</script>

<template>
  <section id="foglalasok" class="py-5">
    <div class="container">
      <div class="d-flex flex-column flex-sm-row justify-content-between align-items-sm-end mb-4 gap-2">
        <div>
          <span class="text-uppercase fw-bold eyebrow-text d-block mb-1">Nyilvántartás</span>
          <h2 class="h3 fw-bold mb-1 font-serif hotel-text">Aktív foglalások</h2>
          <p class="text-muted small mb-0">Jelenleg bent tartózkodó és közelgő vendégek listája.</p>
        </div>

        <span class="badge bg-white hotel-text border rounded-pill px-3 py-2 shadow-sm fw-semibold">
          <i class="bi bi-calendar-check me-1 text-warning-emphasis"></i>
          {{ bookings.length }} aktív foglalás
        </span>
      </div>
      <div class="card border shadow-sm rounded-4 overflow-hidden">
        <div class="table-responsive">
          <table class="table table-hover align-middle mb-0">
            <thead class="table-light border-bottom">
              <tr class="text-uppercase small text-muted">
                <th class="ps-4 py-3 fw-semibold">Azonosító</th>
                <th class="py-3 fw-semibold">Vendég</th>
                <th class="py-3 fw-semibold">Szoba</th>
                <th class="py-3 fw-semibold">Időszak</th>
                <th class="py-3 fw-semibold">Végösszeg</th>
                <th class="py-3 fw-semibold">Állapot</th>
                <th class="pe-4 py-3 text-end fw-semibold">Művelet</th>
              </tr>
            </thead>
            <tbody class="border-top-0">
              <tr v-for="booking in bookings" :key="booking.id">
                <td class="ps-4 py-3">
                  <span class="badge bg-light text-secondary border font-monospace fw-normal px-2 py-1">
                    {{ booking.id }}
                  </span>
                </td>
                <td class="py-3">
                  <div class="fw-semibold hotel-text">{{ booking.guestName }}</div>
                  <div class="small text-muted">{{ booking.contact }}</div>
                </td>
                <td class="py-3">
                  <div class="d-inline-flex align-items-center bg-light border rounded-pill pe-3 p-1">
                    <span class="badge rounded-pill hotel-badge me-2 font-serif">
                      {{ booking.roomNumber }}
                    </span>
                    <span class="small fw-medium text-dark">{{ booking.roomType }}</span>
                  </div>
                </td>
                <td class="py-3">
                  <div class="small fw-medium text-dark">
                    {{ booking.checkIn }} – {{ booking.checkOut }}
                  </div>
                  <div class="small text-muted">{{ booking.nights }} éjszaka</div>
                </td>
                <td class="py-3 fw-bold hotel-text">
                  {{ booking.totalPrice }}
                </td>

                <td class="py-3">
                  <span class="badge border rounded-pill px-3 py-1 fw-medium" :class="getBadgeClass(booking.status)">
                    {{ booking.status }}
                  </span>
                </td>
                <td class="pe-4 py-3 text-end">
                  <button type="button" class="btn btn-sm btn-light border btn-edit me-2" title="Foglalás módosítása"
                    @click="editBooking(booking.id)">
                    Módosítás
                  </button>
                  <button type="button" class="btn btn-sm btn-light border btn-delete" title="Foglalás törlése"
                    @click="removeBooking(booking.id)">

                    Törlés
                  </button>
                </td>
              </tr>
              <tr v-if="bookings.length === 0">
                <td colspan="7" class="text-center py-5 text-muted">
                  <i class="bi bi-inbox fs-4 d-block mb-1 opacity-50"></i>
                  Nincs megjeleníthető aktív foglalás.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.font-serif {
  font-family: Georgia, serif;
}

.eyebrow-text {
  font-size: 11px;
  letter-spacing: 1.5px;
  color: #9e8a52;
}

.hotel-text {
  color: #133a32;
}

.hotel-badge {
  background-color: #164239;
  color: #d6c28d;
}

.btn-delete {
  color: #6c757d;
  transition: all 0.2s ease;
}

.btn-delete:hover {
  background-color: #dc3545;
  border-color: #dc3545;
  color: #fff;
}

.btn-edit {
  color: #0d6efd;
  transition: all 0.2s ease;
}

.btn-edit:hover {
  background-color: #0d6efd;
  border-color: #0d6efd;
  color: #fff;
}
</style>