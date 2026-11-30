<script setup>
import { ref, computed } from 'vue';
import { hotelState } from '../state/state';

const store = hotelState();

const editingId = ref(null);
const guestName = ref('');
const roomNumber = ref('');
const guestsCount = ref(1);
const checkIn = ref('');
const checkOut = ref('');

const feedback = ref({ type: '', text: '' });

const availableRooms = computed(() => store.getRooms());

const selectedRoomMaxCapacity = computed(() => {
  if (!roomNumber.value) return 10;
  const found = availableRooms.value.find(
    (r) => r.getRoomNumber() === Number(roomNumber.value)
  );
  return found ? found.getCapacity() : 10;
});

const resetForm = () => {
  editingId.value = null;
  guestName.value = '';
  roomNumber.value = '';
  guestsCount.value = 1;
  checkIn.value = '';
  checkOut.value = '';
};

const handleSubmit = () => {
  feedback.value = { type: '', text: '' };

  let result;
  if (editingId.value !== null) {
    result = store.updateBooking(
      editingId.value,
      guestName.value,
      Number(roomNumber.value),
      checkIn.value,
      checkOut.value,
      Number(guestsCount.value)
    );
  } else {
    result = store.addBooking(
      guestName.value,
      Number(roomNumber.value),
      checkIn.value,
      checkOut.value,
      Number(guestsCount.value)
    );
  }

  if (result.success) {
    feedback.value = { type: 'success', text: result.message };
    resetForm();
  } else {
    feedback.value = { type: 'error', text: result.message };
  }
};

const prefillRoom = (selectedRoomNum) => {
  resetForm();
  roomNumber.value = selectedRoomNum;
  feedback.value = { type: '', text: '' };
};

const startEdit = (booking) => {
  editingId.value = booking.getId();
  guestName.value = booking.getGuestName();
  roomNumber.value = booking.getRoomNumber();
  guestsCount.value = booking.getGuestsCount();
  checkIn.value = booking.getCheckIn();
  checkOut.value = booking.getCheckOut();
  feedback.value = { type: '', text: '' };
};

defineExpose({ prefillRoom, startEdit });
</script>

<template>
  <section id="uj-foglalas" class="booking-section py-5 border-top border-bottom">
    <div class="container py-lg-2">
      <div class="row align-items-center g-4 g-lg-5">
        <div class="col-12 col-lg-5">
          <p class="text-uppercase fw-bold small tracking-wide text-gold mb-2">
            Foglaláskezelés
          </p>
          <h2 class="display-6 fw-bold font-serif text-forest mb-3">
            Érkezéstől a távozásig, egyszerűen.
          </h2>
          <p class="text-muted mb-4">
            A rendszer automatikusan ellenőrzi a dátumokat, a szoba kapacitását és az esetleges átfedéseket.
          </p>

          <ul class="list-unstyled d-grid gap-3 mb-0">
            <li class="d-flex align-items-center gap-2 text-forest fw-medium">
              <i class="bi bi-check-circle-fill fs-5"></i>
              <span>- Azonnali elérhetőség-ellenőrzés</span>
            </li>
            <li class="d-flex align-items-center gap-2 text-forest fw-medium">
              <i class="bi bi-check-circle-fill fs-5"></i>
              <span>- Biztonságos módosítás</span>
            </li>
            <li class="d-flex align-items-center gap-2 text-forest fw-medium">
              <i class="bi bi-check-circle-fill fs-5"></i>
              <span>- Egyértelmű visszajelzések</span>
            </li>
          </ul>
        </div>
        <div class="col-12 col-lg-7">
          <div class="card border-0 shadow-sm rounded-4">
            <div class="card-body p-4 p-md-5">

              <div class="d-flex justify-content-between align-items-center mb-1">
                <span class="text-uppercase fw-bold small tracking-wide text-gold">
                  {{ editingId !== null ? 'Foglalás módosítása' : 'Gyors ügyintézés' }}
                </span>
                <button v-if="editingId !== null" type="button" class="btn btn-sm btn-outline-secondary rounded-3"
                  @click="resetForm">
                  <i class="bi bi-x-lg me-1"></i>Mégse
                </button>
              </div>

              <h3 class="h4 fw-bold font-serif text-forest mb-1">
                {{ editingId !== null ? `Foglalás szerkesztése (#${editingId})` : 'Új foglalás' }}
              </h3>
              <p class="text-muted small mb-4">Minden mező kitöltése kötelező.</p>
              <div v-if="feedback.text"
                class="alert d-flex align-items-center gap-2 py-2 px-3 rounded-3 small fw-medium mb-4"
                :class="feedback.type === 'success' ? 'alert-success' : 'alert-danger'" role="alert">
                <i class="bi fs-6"
                  :class="feedback.type === 'success' ? 'bi-check-circle-fill' : 'bi-exclamation-triangle-fill'"></i>
                <div>{{ feedback.text }}</div>
              </div>

              <form @submit.prevent="handleSubmit">
                <div class="mb-3">
                  <label for="guestNameInput" class="form-label fw-semibold small text-forest">
                    Vendég neve
                  </label>
                  <div class="input-group">
                    <input id="guestNameInput" v-model="guestName" type="text" class="form-control"
                      placeholder="pl. Lőrincz Márton" />
                  </div>
                </div>
                <div class="row g-3 mb-3">
                  <div class="col-12 col-sm-8">
                    <label for="roomSelect" class="form-label fw-semibold small text-forest">
                      Szoba
                    </label>
                    <select id="roomSelect" v-model="roomNumber" class="form-select">
                      <option value="" disabled>Válasszon szobát</option>
                      <option v-for="room in availableRooms" :key="room.getRoomNumber()" :value="room.getRoomNumber()">
                        {{ room.getRoomNumber() }}. szoba – {{ room.getType() }} (max. {{ room.getCapacity() }} fő)
                      </option>
                    </select>
                  </div>

                  <div class="col-12 col-sm-4">
                    <label for="guestsInput" class="form-label fw-semibold small text-forest">
                      Vendégek
                    </label>
                    <input id="guestsInput" v-model.number="guestsCount" type="number" min="1"
                      :max="selectedRoomMaxCapacity" class="form-control" />
                  </div>
                </div>
                <div class="row g-3 mb-4">
                  <div class="col-12 col-sm-6">
                    <label for="checkInInput" class="form-label fw-semibold small text-forest">
                      Érkezés
                    </label>
                    <input id="checkInInput" v-model="checkIn" type="date" class="form-control" />
                  </div>

                  <div class="col-12 col-sm-6">
                    <label for="checkOutInput" class="form-label fw-semibold small text-forest">
                      Távozás
                    </label>
                    <input id="checkOutInput" v-model="checkOut" type="date" class="form-control" />
                  </div>
                </div>  
                <button type="submit" class="btn btn-forest w-100 py-2 fw-semibold rounded-3">
                  <i class="bi bi-check-lg me-1"></i>
                  {{ editingId !== null ? 'Módosítások mentése' : 'Foglalás rögzítése' }}
                </button>
              </form>

            </div>
          </div>
        </div>

      </div>
    </div>
  </section>
</template>

<style scoped>
.booking-section {
  background-color: #f4f1ea;
  border-color: #e7e2d8 !important;
}

.font-serif {
  font-family: Georgia, serif;
}

.tracking-wide {
  letter-spacing: 1.3px;
}

.text-gold {
  color: #9c824a;
}

.text-forest {
  color: #133a32;
}

.btn-forest {
  background-color: #164239;
  color: #ffffff;
  border: none;
}

.btn-forest:hover {
  background-color: #0e2e27;
  color: #d6c28d;
}

.form-control:focus,
.form-select:focus {
  border-color: #164239;
  box-shadow: 0 0 0 0.25rem rgba(22, 66, 57, 0.15);
}
</style>
