const massToKg = { kg: 1, g: 1/1000, mg: 1/1e6, lb: 0.45359237 };
const volumeToM3 = { m3: 1, L: 1/1000, mL: 1/1e6, cm3: 1/1e6 };


const el = id => document.getElementById(id);
const massInput = el('mass');
const massUnit = el('massUnit');
const volumeInput = el('volume');
const volumeUnit = el('volumeUnit');
const calcBtn = el('calc');
const resetBtn = el('reset');
const swapBtn = el('swap');
const rhoEl = el('rho');
const rhoDet = el('rhoDetail');


function formatNumber(x){
if (!isFinite(x)) return '—';
if (Math.abs(x) >= 1000) return x.toExponential(6).replace(/e\+?/, 'e');
if (Math.abs(x) < 0.0001) return x.toExponential(6).replace(/e\+?/, 'e');
return Number(x.toFixed(6)).toString();
}


function calculate(){
const mVal = parseFloat(massInput.value);
const vVal = parseFloat(volumeInput.value);
if (isNaN(mVal) || isNaN(vVal)){
rhoEl.textContent = 'Zadej čísla pro hmotnost i objem.';
return;
}
if (vVal === 0){
rhoEl.textContent = 'Objem nesmí být 0.';
return;
}


const mSI = mVal * (massToKg[massUnit.value] ?? 1);
const vSI = vVal * (volumeToM3[volumeUnit.value] ?? 1);
const rho = mSI / vSI;
const rho_g_per_cm3 = rho / 1000;


rhoEl.textContent = formatNumber(rho) + ' kg/m³';
rhoDet.innerHTML = `${formatNumber(rho_g_per_cm3)} g/cm³ (ekvivalent)<br>Hmotnost v SI: ${formatNumber(mSI)} kg — Objem v SI: ${formatNumber(vSI)} m³`;
}


calcBtn.addEventListener('click', calculate);
resetBtn.addEventListener('click', ()=>{
massInput.value = '';
volumeInput.value = '';
rhoEl.textContent = '—';
rhoDet.textContent = 'Výsledek se zobrazí zde. Výchozí jednotka: kg/m³ (a g/cm³).';
});


swapBtn.addEventListener('click', ()=>{
const mVal = massInput.value;
const vVal = volumeInput.value;
massInput.value = vVal;
volumeInput.value = mVal;
});
