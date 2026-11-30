<script setup>
import { ref } from 'vue';

const checkIn = ref('2026-12-01');
const checkOut = ref('2026-12-02');
const roomType = ref('all');
const onlyAvailable = ref(false);
</script>

<template>
  <section id="szobak" class="overview-section pt-5 pb-3">
    <div class="container">
      <div class="mb-4">
        <span class="section-eyebrow">ÁTTEKINTÉS</span>
        <h2 class="section-title mt-1 mb-2">Szobák elérhetősége</h2>
        <p class="section-subtitle mb-0">
          Válasszon időszakot a pontos foglaltság megtekintéséhez.
        </p>
      </div>
      <div class="filter-card p-3 p-md-4">
        <div class="row g-3 align-items-end">
          <div class="col-12 col-sm-6 col-lg-3">
            <label for="checkIn" class="form-label custom-label">Érkezés</label>
            <input id="checkIn" v-model="checkIn" type="date" class="form-control custom-input" />
          </div>
          <div class="col-12 col-sm-6 col-lg-3">
            <label for="checkOut" class="form-label custom-label">Távozás</label>
            <input id="checkOut" v-model="checkOut" type="date" class="form-control custom-input" />
          </div>
          <div class="col-12 col-sm-6 col-lg-3">
            <label for="roomType" class="form-label custom-label">Szobatípus</label>
            <select id="roomType" v-model="roomType" class="form-select custom-input">
              <option value="all">Mindegyik</option>
              <option value="single">Egyágyas</option>
              <option value="double">Kétágyas</option>
              <option value="suite">Lakosztály</option>
            </select>
          </div>
          <div class="col-12 col-sm-6 col-lg-3 d-flex align-items-center pb-lg-2">
            <div class="form-check custom-check ms-lg-2">
              <input id="onlyAvailable" v-model="onlyAvailable" class="form-check-input" type="checkbox" />
              <label class="form-check-label" for="onlyAvailable">
                Csak szabad szobák
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.section-eyebrow {
  display: inline-block;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 1.5px;
  color: #9e8a52;
  text-transform: uppercase;
}

.section-title {
  font-family: Georgia, serif;
  font-size: clamp(26px, 3vw, 34px);
  font-weight: 700;
  color: #133a32;
}

.section-subtitle {
  color: #64756f;
  font-size: 14px;
}

.filter-card {
  background: #ffffff;
  border: 1px solid #e4e9e6;
  border-radius: 14px;
  box-shadow: 0 6px 20px rgba(19, 58, 50, 0.04);
}

.custom-label {
  font-size: 11.5px;
  font-weight: 600;
  color: #53665f;
  margin-bottom: 6px;
}

.custom-input {
  border: 1px solid #dce3df;
  border-radius: 9px;
  padding: 9px 13px;
  font-size: 13.5px;
  color: #1a2b26;
  background-color: #fbfcfb;
  transition: all 0.2s ease;
}

.custom-input:focus {
  background-color: #fff;
  border-color: #164239;
  box-shadow: 0 0 0 3px rgba(22, 66, 57, 0.1);
}

.custom-check .form-check-input {
  width: 17px;
  height: 17px;
  border-color: #c5d1cc;
  cursor: pointer;
}

.custom-check .form-check-input:checked {
  background-color: #164239;
  border-color: #164239;
}

.custom-check .form-check-label {
  font-size: 13.5px;
  font-weight: 500;
  color: #2c3e38;
  cursor: pointer;
  padding-left: 4px;
}
</style>
