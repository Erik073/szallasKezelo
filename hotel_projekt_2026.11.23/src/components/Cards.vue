<script setup>
import { computed } from 'vue';
import { hotelState } from '../state/state';

const store = hotelState();

const getRoomIcon = (type) => {
  switch (type) {
    case 'egyágyas':
      return 'bi-person';
    case 'kétágyas':
      return 'bi-people';
    case 'lakosztály':
      return 'bi-stars';
    default:
      return 'bi-door-closed';
  }
};


const rooms = computed(() => {
  const allRooms = store.getRooms();
  const allBookings = store.getBookings();

  return allRooms.map((room) => {
    const roomNumber = room.getRoomNumber();
    const type = room.getType();

    const isBooked = allBookings.some((b) => b.getRoomNumber() === roomNumber);

    return {
      id: roomNumber,
      type: type,
      capacity: room.getCapacity(),
      price: room.getPrice().toLocaleString('hu-HU'),
      icon: getRoomIcon(type),
      status: isBooked ? 'Foglalt' : 'Szabad',
    };
  });
});
</script>

<template>
  <section class="cards-section py-3 pb-5">
    <div class="container">
      <div class="row g-3 g-lg-4">
        <div v-for="room in rooms" :key="room.id" class="col-12 col-sm-6 col-lg-3">
          <div class="room-card h-100 d-flex flex-column justify-content-between">
            <div>
              <div class="d-flex justify-content-between align-items-center mb-3">
                <div class="room-icon">
                  <i :class="['bi', room.icon]"></i>
                </div>
                <span class="status-badge" :class="room.status === 'Szabad' ? 'status-free' : 'status-busy'">
                  <span class="status-dot"></span>
                  {{ room.status }}
                </span>
              </div>
              <div class="room-type">{{ room.type }}</div>
              <h3 class="room-number mb-3">{{ room.id }}. szoba</h3>
            </div>
            <div>
              <div class="room-meta d-flex justify-content-between align-items-center pt-3 mb-3">
                <span class="capacity">
                  <i class="bi bi-person me-1"></i>{{ room.capacity }} fő
                </span>
                <span class="price">
                  {{ room.price }} Ft <small>/ éj</small>
                </span>
              </div>
              <a href="#uj-foglalas" class="btn btn-book w-100" :class="{ disabled: room.status !== 'Szabad' }">
                Szoba foglalása
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.room-card {
  background: #ffffff;
  border: 1px solid #e4e9e6;
  border-radius: 14px;
  padding: 20px;
  box-shadow: 0 4px 14px rgba(19, 58, 50, 0.03);
  transition: transform 0.22s ease, box-shadow 0.22s ease, border-color 0.22s ease;
}

.room-card:hover {
  transform: translateY(-4px);
  border-color: #c2d1cb;
  box-shadow: 0 12px 26px rgba(19, 58, 50, 0.08);
}

.room-icon {
  width: 36px;
  height: 36px;
  border-radius: 9px;
  background-color: #f1f5f3;
  color: #164239;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
}

.status-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 11px;
  font-weight: 600;
  padding: 4px 10px;
  border-radius: 20px;
}

.status-free {
  background-color: #eaf6ef;
  color: #18794e;
  border: 1px solid #ccebd9;
}

.status-free .status-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background-color: #18794e;
}

.status-busy {
  background-color: #fdf0ef;
  color: #b42318;
  border: 1px solid #f9d5d2;
}

.status-busy .status-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background-color: #b42318;
}

.room-type {
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 1.2px;
  color: #82948d;
  text-transform: uppercase;
  margin-bottom: 3px;
}

.room-number {
  font-family: Georgia, serif;
  font-size: 21px;
  font-weight: 700;
  color: #133a32;
}

.room-meta {
  border-top: 1px solid #eef2f0;
  font-size: 13px;
}

.capacity {
  color: #6b7d76;
  font-weight: 500;
}

.price {
  font-weight: 700;
  color: #133a32;
  font-size: 14px;
}

.price small {
  font-weight: 400;
  color: #7c8e87;
  font-size: 12px;
}

.btn-book {
  background-color: #164239;
  color: #ffffff;
  font-size: 13px;
  font-weight: 600;
  padding: 9px 14px;
  border-radius: 8px;
  border: none;
  transition: background-color 0.2s ease, transform 0.15s ease;
}

.btn-book:hover {
  background-color: #0e2e27;
  color: #d6c28d;
}

.btn-book.disabled {
  background-color: #cfd8d4;
  color: #6c7d76;
}
</style>
