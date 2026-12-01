<script setup>
import { nextTick, ref } from 'vue';
import Active from './components/Active.vue';
import Cards from './components/Cards.vue';
import Filter from './components/Filter.vue';
import Form from './components/Form.vue';
import { hotelState } from './state/state';

const store = hotelState();
const formRef = ref(null);

const handleEditBooking = async (bookingId) => {
  await nextTick();

  const booking = store.getBookings().find((item) => item.getId() == bookingId);
  if (!booking) return;

  formRef.value?.startEdit(booking);
  document.querySelector('#uj-foglalas')?.scrollIntoView({
    behavior: 'smooth',
    block: 'start'
  });
};

const handleBookRoom = async (roomNumber) => {
  await nextTick();

    const roomSelect = document.querySelector('#roomSelect');
  if (roomSelect) {
    roomSelect.value = String(roomNumber);
    roomSelect.dispatchEvent(new Event('change', { bubbles: true }));
  }

  document.querySelector('#uj-foglalas')?.scrollIntoView({
    behavior: 'smooth',
    block: 'start'
  });
};
</script>

<template>
  <div class="app-wrapper d-flex flex-column min-vh-100">
    <header class="top-section">
      <nav class="navbar navbar-expand-lg navbar-dark">
        <div class="container">
          <a class="navbar-brand d-flex align-items-center gap-3" href="#">
            <div class="d-flex flex-column">
              <span class="brand-title">Harmónia</span>
              <span class="brand-subtitle">HOTEL RECEPCIÓ</span>
            </div>
          </a>

          <button class="navbar-toggler border-0 shadow-none" type="button" data-bs-toggle="collapse"
            data-bs-target="#navbarMenu" aria-controls="navbarMenu" aria-expanded="false" aria-label="Menü megnyitása">
            <span class="navbar-toggler-icon"></span>
          </button>

          <div class="collapse navbar-collapse" id="navbarMenu">
            <div class="navbar-nav ms-auto align-items-lg-center gap-lg-3 mt-3 mt-lg-0">
              <a class="nav-link" href="#szobak">Szobák</a>
              <a class="nav-link" href="#foglalasok">Foglalások</a>

              <a href="#uj-foglalas" class="btn btn-new-booking ms-lg-2">
                <i class="bi bi-plus-lg me-1"></i>
               +  Új foglalás
              </a>
            </div>
          </div> 
        </div>
      </nav>

      <section class="hero-section">
        <div class="container">
          <div class="row align-items-center py-4 py-lg-5">
            <div class="col-lg-7">
              <div class="hero-badge mb-3">
                <i class="bi bi-grid-1x2-fill me-2"></i>
                RECEPCIÓS MUNKAFELÜLET
              </div>

              <h1 class="hero-title">
                Minden foglalás.
                <br />
                <span>Egy helyen.</span>
              </h1>

              <p class="hero-description mt-3 mb-0">
                Tekintse át a szobák állapotát, kezelje a vendégek
                foglalásait gyorsan és magabiztosan.
              </p>
            </div>

            <div class="col-lg-5 mt-4 mt-lg-0">
              <div class="stats-container">
                <div class="row g-0">
                  <div class="col-4 stat-item">
                    <h3>8</h3>
                    <small>szoba</small>
                  </div>

                  <div class="col-4 stat-item">
                    <h3>5</h3>
                    <small>foglalás</small>
                  </div>

                  <div class="col-4 stat-item">
                    <h3>8</h3>
                    <small>szabad szoba</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </header>

    <main class="flex-grow-1 main-content">
      <Filter />
      <Cards @book-room="handleBookRoom" />
      <Form ref="formRef" />
      <Active @edit-booking="handleEditBooking" />
    </main>

    <footer class="footer-section mt-auto">
      <div class="container">
        <div class="d-flex flex-column flex-sm-row justify-content-between align-items-center gap-2">
          <span class="footer-brand">&copy; 2026 Harmónia Hotel &bull; bankitatabanya.hu</span>
          <span class="footer-note">Recepciós ügyviteli rendszer</span>
        </div>
      </div>
    </footer>
  </div>
</template>

<style scoped>
.app-wrapper {
  background-color: #f6f7f5;
  color: #1e2925;
}

.top-section {
  background:
    radial-gradient(circle at 85% 30%, rgba(214, 194, 141, 0.14), transparent 50%),
    linear-gradient(135deg, #164239 0%, #0e2e27 100%);
  color: #fff;
  box-shadow: 0 10px 30px rgba(14, 46, 39, 0.12);
}

.navbar {
  padding: 18px 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.brand-icon {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  background: rgba(214, 194, 141, 0.12);
  border: 1px solid rgba(214, 194, 141, 0.25);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #d6c28d;
  font-size: 18px;
  transition: transform 0.2s ease;
}

.navbar-brand:hover .brand-icon {
  transform: translateY(-1px);
}

.brand-title {
  font-family: Georgia, serif;
  font-size: 18px;
  font-weight: 700;
  line-height: 1.1;
  letter-spacing: 0.3px;
  color: #fff;
}

.brand-subtitle {
  font-size: 9px;
  letter-spacing: 1.4px;
  color: #a8bdb5;
  margin-top: 2px;
}

.navbar .nav-link {
  color: #d4dfda !important;
  font-size: 13.5px;
  font-weight: 500;
  padding: 6px 10px;
  border-radius: 6px;
  transition: all 0.2s ease;
}

.navbar .nav-link:hover {
  color: #fff !important;
  background: rgba(255, 255, 255, 0.06);
}

.btn-new-booking {
  background-color: #f8f6f0;
  color: #133a32;
  font-size: 12.5px;
  font-weight: 600;
  padding: 8px 16px;
  border-radius: 7px;
  border: 1px solid transparent;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.12);
  transition: all 0.2s ease;
}

.btn-new-booking:hover {
  background-color: #d6c28d;
  color: #0e2e27;
  transform: translateY(-1px);
}

.hero-section {
  padding: 15px 0 35px;
}

.hero-badge {
  display: inline-flex;
  align-items: center;
  color: #d6c28d;
  background: rgba(214, 194, 141, 0.1);
  border: 1px solid rgba(214, 194, 141, 0.2);
  padding: 5px 12px;
  border-radius: 20px;
  font-size: 10.5px;
  font-weight: 600;
  letter-spacing: 1.4px;
}

.hero-title {
  font-family: Georgia, serif;
  font-size: clamp(32px, 4vw, 48px);
  line-height: 1.12;
  font-weight: 600;
  color: #fff;
}

.hero-title span {
  color: #d6c28d;
  font-style: italic;
  font-weight: 400;
}

.hero-description {
  color: #bfd0c9;
  font-size: 14.5px;
  line-height: 1.65;
  max-width: 460px;
}

.stats-container {
  background: rgba(255, 255, 255, 0.07);
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 14px;
  overflow: hidden;
  backdrop-filter: blur(12px);
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.15);
}

.stat-item {
  text-align: center;
  padding: 24px 8px;
  border-right: 1px solid rgba(255, 255, 255, 0.08);
  transition: background 0.2s ease;
}

.stat-item:hover {
  background: rgba(255, 255, 255, 0.04);
}

.stat-item:last-child {
  border-right: none;
}

.stat-item h3 {
  font-family: Georgia, serif;
  font-size: 28px;
  font-weight: 700;
  color: #fff;
  margin-bottom: 4px;
}

.stat-item small {
  color: #b7c9c1;
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.8px;
}

.footer-section {
  background-color: #0e2e27;
  color: #9cb2a9;
  padding: 20px 0;
  font-size: 12px;
  border-top: 1px solid rgba(255, 255, 255, 0.06);
}

.footer-note {
  color: #779187;
}

@media (max-width: 991px) {
  .stats-container {
    max-width: 480px;
  }
}

@media (max-width: 576px) {
  .stat-item {
    padding: 18px 4px;
  }

  .stat-item h3 {
    font-size: 23px;
  }
}
</style>