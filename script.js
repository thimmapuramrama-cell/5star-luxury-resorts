
// 4. BOOKING JS LOGIC WITH ANIMATION
function checkAvail(){
 const btn=document.getElementById('searchBtn');
 const res=document.getElementById('result');
 const ci=document.getElementById('checkin').value;
 const co=document.getElementById('checkout').value;
 const gu=document.getElementById('guests').value;
 btn.innerHTML='<span class="spinner-border spinner-border-sm"></span> Checking...';
 btn.disabled=true;
 setTimeout(()=>{
  btn.innerHTML='<i class="bi bi-check-circle me-2"></i>3 VILLAS AVAILABLE';
  btn.style.background='#fff';
  res.classList.remove('d-none');
  res.innerHTML=`<div class="d-flex justify-content-between align-items-center flex-wrap">
  <div><h6 class="gold mb-1">✓ Available for ${ci} to ${co} • ${gu}</h6><small class="text-secondary">Cliffside Villa $899 | Jungle Suite $1299 | Royal Retreat $2499</small></div>
  <button class="btn btn-gold btn-sm mt-2" onclick="alert('Redirecting to Booking Engine...')">BOOK NOW</button></div>`;
  btn.disabled=false;
 },1800);
}

