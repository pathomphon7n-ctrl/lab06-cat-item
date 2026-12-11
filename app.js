const scene = document.querySelector('a-scene');
const catMotion = document.querySelector('#cat-motion');
const smellEffect = document.querySelector('#smell-effect');
const stormEffect = document.querySelector('#storm-effect');
const message = document.querySelector('#message');
const state = { cat: false, smell: false, storm: false };
let floating = false;

function render() {
  for (const key of Object.keys(state)) {
    document.querySelector('#' + key + '-status').textContent = state[key] ? 'พบแล้ว' : 'ยังไม่พบ';
  }
  const smell = state.cat && state.smell;
  const storm = state.cat && state.storm;
  smellEffect.setAttribute('visible', smell);
  stormEffect.setAttribute('visible', storm);
  if (storm !== floating) {
    floating = storm;
    if (storm) {
      catMotion.setAttribute('animation__float', {
        property: 'position', from: '0 0.12 0.08', to: '0 0.38 0.08',
        dur: 1300, dir: 'alternate', easing: 'easeInOutSine', loop: true
      });
    } else {
      catMotion.removeAttribute('animation__float');
      catMotion.setAttribute('position', '0 0 0');
    }
  }
  message.classList.toggle('powered', smell || storm);
  if (!state.cat) {
    message.textContent = 'ส่องการ์ดใบที่ 1 เพื่อแสดงโดราเอม่อน';
  } else {
    const effects = [];
    if (smell) effects.push('วงแหวนและหญ้าเงินคราม');
    if (storm) effects.push('ค้อนสายฟ้า');
    message.textContent = effects.join(' · ') || 'โดราเอม่อน · เพิ่มการ์ดวงแหวนหรือค้อน';
  }
}
for (const key of Object.keys(state)) {
  const target = document.querySelector('#' + key + '-target');
  target.addEventListener('targetFound', () => { state[key] = true; render(); });
  target.addEventListener('targetLost', () => { state[key] = false; render(); });
}
scene.addEventListener('arReady', render);
scene.addEventListener('arError', () => {
  message.textContent = 'เปิด AR ไม่ได้ · ตรวจสิทธิ์กล้องและไฟล์ .mind';
});
if (!window.isSecureContext) {
  message.textContent = 'เปิดผ่าน HTTPS เพื่อใช้กล้อง';
}
