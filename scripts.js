

// ===== DYNAMIC DATA =====
const heroImages = [
 "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1600",
 "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1600",
 "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1600"
];
const roomsData = [
 {name:"Presidential Villa", price:25000, img:"https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800", desc:"Private Pool • Forest View • 2BHK • Butler Service", tag:"BEST SELLER"},
 {name:"Forest Pool Villa", price:18000, img:"https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800", desc:"Infinity Pool • 180° Forest • Outdoor Shower", tag:"LUXURY"},
 {name:"Lake View Suite", price:12000, img:"https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800", desc:"Gandipet Lake View • King Bed • Balcony", tag:"ROMANTIC"},
 {name:"Garden Deluxe", price:8500, img:"https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=800", desc:"Garden Access • Couple Friendly • 400 sqft", tag:"VALUE"}
];
const galleryImgs = [
 "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1600",
 "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1600",
 "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1600"
];

// Render Hero
let hHTML=""; heroImages.forEach((img,i)=>{hHTML+=`<div class="hero-slide ${i==0?'active':''}" style="background-image:url('${img}')"></div>`}); document.getElementById('heroSlides').innerHTML=hHTML;
let cur=0; setInterval(()=>{document.querySelectorAll('.hero-slide').forEach(s=>s.classList.remove('active')); cur=(cur+1)%heroImages.length; document.querySelectorAll('.hero-slide')[cur].classList.add('active')},4000);

// Render Rooms
document.getElementById('roomsContainer').innerHTML = roomsData.map(r=>`
<div class="col-md-6 col-lg-3"><div class="card-lux h-100 overflow-hidden position-relative">
<span class="price-tag">₹${r.price.toLocaleString('en-IN')}/Night</span>
<img src="${r.img}" class="room-img w-100"><div class="p-3"><p class="gold small mb-1">${r.tag}</p><h5 class="serif">${r.name}</h5><p class="small text-white-50">${r.desc}</p><button class="btn-gold w-100 btn-sm mt-2" onclick="selectRoom('${r.name}',${r.price})">BOOK NOW</button></div></div></div>`).join('');

// Render Gallery
document.getElementById('galleryInner').innerHTML = galleryImgs.map((img,i)=>`<div class="carousel-item ${i==0?'active':''}"><img src="${img}" class="d-block w-100" style="height:500px;object-fit:cover;border-radius:16px"></div>`).join('');

// Dates Dynamic
const today=new Date(); const fmt=d=>d.toISOString().split('T')[0];
document.getElementById('cin').value=fmt(today); document.getElementById('f_cin').value=fmt(today);
let out=new Date(); out.setDate(today.getDate()+1); document.getElementById('cout').value=fmt(out); document.getElementById('f_cout').value=fmt(out);
document.getElementById('cin').min=fmt(today); document.getElementById('cout').min=fmt(new Date(today.getTime()+86400000));
document.getElementById('cin').addEventListener('change',e=>{let d=new Date(e.target.value); d.setDate(d.getDate()+1); document.getElementById('cout').min=fmt(d)})

function selectRoom(name,price){document.getElementById('f_room').value=`${name} - ₹${price}`; document.getElementById('contact').scrollIntoView({behavior:'smooth'}); openBook()}
function openBook(){document.getElementById('f_cin').value=document.getElementById('cin').value; document.getElementById('f_cout').value=document.getElementById('cout').value;}

// Booking Form -> WhatsApp
document.getElementById('bookingForm').addEventListener('submit',function(e){
 e.preventDefault();
 let data={name:document.getElementById('name').value, phone:document.getElementById('phone').value, cin:document.getElementById('f_cin').value, cout:document.getElementById('f_cout').value, room:document.getElementById('f_room').value, guest:document.getElementById('f_guest').value, msg:document.getElementById('msg').value};
 let text=`*NEW BOOKING - MRUGAVANI RESORT*%0A%0A*Name:* ${data.name}%0A*Phone:* ${data.phone}%0A*Check-in:* ${data.cin}%0A*Check-out:* ${data.cout}%0A*Room:* ${data.room}%0A*Guests:* ${data.guest}%0A*Request:* ${data.msg}`;
 window.open(`https://wa.me/919573939909?text=${text}`,'_blank');
});
