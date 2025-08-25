// Pride Dining JS
const TODAY = new Date();
const dayKey = ["sun","mon","tue","wed","thu","fri","sat"][TODAY.getDay()];

// Hardcoded dataset (names, address, tags, price, today's hours)
const LOCATIONS = [
  {
    name: "Dutch Treats",
    address: "900 Fulton Ave, Hempstead, NY 11549 (Mack Student Center)",
    lat: 40.71377, lon: -73.60123,
    tags: ["Grab & Go","Drinks","Snacks","Popular"],
    price: "$$",
    hours: {mon:"7:30 AM – 11:00 PM", tue:"7:30 AM – 11:00 PM", wed:"7:30 AM – 11:00 PM", thu:"7:30 AM – 11:00 PM", fri:"7:30 AM – 8:00 PM", sat:"10:00 AM – 8:00 PM", sun:"10:00 AM – 11:00 PM"}
  },
  {
    name: "Student Center Café",
    address: "Mack Student Center, Hempstead, NY 11549",
    lat: 40.7139, lon: -73.6015,
    tags: ["Breakfast","Lunch","Dinner","Popular","Drinks"],
    price: "$$",
    hours: {mon:"8:00 AM – 8:00 PM", tue:"8:00 AM – 8:00 PM", wed:"8:00 AM – 8:00 PM", thu:"8:00 AM – 8:00 PM", fri:"8:00 AM – 6:00 PM", sat:"11:00 AM – 5:00 PM", sun:"11:00 AM – 7:00 PM"}
  },
  {
    name: "Bits & Bytes",
    address: "Adams Hall, Hempstead, NY 11549",
    lat: 40.7185, lon: -73.5988,
    tags: ["Grab & Go","Lunch","Drinks","Popular"],
    price: "$",
    hours: {mon:"8:00 AM – 6:00 PM", tue:"8:00 AM – 6:00 PM", wed:"8:00 AM – 6:00 PM", thu:"8:00 AM – 6:00 PM", fri:"8:00 AM – 4:00 PM", sat:"Closed", sun:"Closed"}
  },
  {
    name: "Au Bon Pain",
    address: "Axinn Library, Hempstead, NY 11549",
    lat: 40.7149, lon: -73.6006,
    tags: ["Breakfast","Lunch","Drinks","Vegetarian","Vegan"],
    price: "$$",
    hours: {mon:"7:30 AM – 6:00 PM", tue:"7:30 AM – 6:00 PM", wed:"7:30 AM – 6:00 PM", thu:"7:30 AM – 6:00 PM", fri:"7:30 AM – 4:00 PM", sat:"Closed", sun:"Closed"}
  },
  {
    name: "Einstein Bros. Bagels",
    address: "Breslin Hall, Hempstead, NY 11549",
    lat: 40.7162, lon: -73.5998,
    tags: ["Breakfast","Grab & Go","Drinks","Vegetarian"],
    price: "$",
    hours: {mon:"7:30 AM – 3:00 PM", tue:"7:30 AM – 3:00 PM", wed:"7:30 AM – 3:00 PM", thu:"7:30 AM – 3:00 PM", fri:"7:30 AM – 2:00 PM", sat:"Closed", sun:"Closed"}
  },
  {
    name: "Chick-fil-A",
    address: "Mack Student Center, Hempstead, NY 11549",
    lat: 40.7138, lon: -73.6013,
    tags: ["Lunch","Dinner","Popular"],
    price: "$$",
    hours: {mon:"11:00 AM – 8:00 PM", tue:"11:00 AM – 8:00 PM", wed:"11:00 AM – 8:00 PM", thu:"11:00 AM – 8:00 PM", fri:"11:00 AM – 7:00 PM", sat:"12:00 PM – 6:00 PM", sun:"Closed"}
  },
  {
    name: "Sbarro",
    address: "Mack Student Center, Hempstead, NY 11549",
    lat: 40.7138, lon: -73.6013,
    tags: ["Lunch","Dinner","Vegetarian"],
    price: "$$",
    hours: {mon:"11:00 AM – 8:00 PM", tue:"11:00 AM – 8:00 PM", wed:"11:00 AM – 8:00 PM", thu:"11:00 AM – 8:00 PM", fri:"11:00 AM – 6:00 PM", sat:"12:00 PM – 6:00 PM", sun:"12:00 PM – 6:00 PM"}
  },
  {
    name: "Hofstra Deli",
    address: "Hofstra USA, North Campus, Hempstead, NY 11549",
    lat: 40.7210, lon: -73.5985,
    tags: ["Lunch","Dinner","Grab & Go"],
    price: "$$",
    hours: {mon:"11:00 AM – 8:00 PM", tue:"11:00 AM – 8:00 PM", wed:"11:00 AM – 8:00 PM", thu:"11:00 AM – 8:00 PM", fri:"11:00 AM – 6:00 PM", sat:"Closed", sun:"Closed"}
  },
  {
    name: "Café on the Quad",
    address: "C.V. Starr Hall, Hempstead, NY 11549",
    lat: 40.7131, lon: -73.6023,
    tags: ["Drinks","Snacks","Grab & Go","Popular"],
    price: "$",
    hours: {mon:"8:00 AM – 4:00 PM", tue:"8:00 AM – 4:00 PM", wed:"8:00 AM – 4:00 PM", thu:"8:00 AM – 4:00 PM", fri:"8:00 AM – 2:00 PM", sat:"Closed", sun:"Closed"}
  },
  {
    name: "Starbucks (Student Center)",
    address: "Mack Student Center, Hempstead, NY 11549",
    lat: 40.7139, lon: -73.6014,
    tags: ["Drinks","Snacks","Popular","Grab & Go"],
    price: "$$",
    hours: {mon:"7:30 AM – 9:00 PM", tue:"7:30 AM – 9:00 PM", wed:"7:30 AM – 9:00 PM", thu:"7:30 AM – 9:00 PM", fri:"7:30 AM – 7:00 PM", sat:"9:00 AM – 6:00 PM", sun:"9:00 AM – 7:00 PM"}
  },
  {
    name: "Green Street",
    address: "Student Center, Hempstead, NY 11549",
    lat: 40.71385, lon: -73.60135,
    tags: ["Healthy","Vegan","Vegetarian","Lunch","Dinner"],
    price: "$$",
    hours: {mon:"11:00 AM – 7:00 PM", tue:"11:00 AM – 7:00 PM", wed:"11:00 AM – 7:00 PM", thu:"11:00 AM – 7:00 PM", fri:"11:00 AM – 3:00 PM", sat:"Closed", sun:"Closed"}
  },
  {
    name: "Craft & Kitchen",
    address: "Student Center, Hempstead, NY 11549",
    lat: 40.71385, lon: -73.60135,
    tags: ["Lunch","Dinner","Popular"],
    price: "$$",
    hours: {mon:"11:00 AM – 8:00 PM", tue:"11:00 AM – 8:00 PM", wed:"11:00 AM – 8:00 PM", thu:"11:00 AM – 8:00 PM", fri:"11:00 AM – 6:00 PM", sat:"12:00 PM – 6:00 PM", sun:"12:00 PM – 6:00 PM"}
  }
];

function parseHoursToRanges(str){
  if(!str || /closed/i.test(str)) return [];
  const parts = str.split("–").map(s=>s.trim());
  if(parts.length!==2) return [];
  return [parts];
}
function to24(hm){
  const m = hm.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if(!m) return null;
  let h = parseInt(m[1],10), min = parseInt(m[2],10);
  const ampm = m[3].toUpperCase();
  if(ampm==="PM" && h!==12) h+=12;
  if(ampm==="AM" && h===12) h=0;
  return h*60+min;
}
function isOpenNow(hoursStr, now=new Date()){
  const ranges = parseHoursToRanges(hoursStr);
  if(!ranges.length) return false;
  const mins = now.getHours()*60+now.getMinutes();
  return ranges.some(([a,b]) => {
    const start = to24(a), end = to24(b);
    return start!=null && end!=null && mins>=start && mins<=end;
  });
}
function haversineMi(lat1, lon1, lat2, lon2){
  const toRad = d=>d*Math.PI/180;
  const R = 3958.7613;
  const dLat = toRad(lat2-lat1), dLon = toRad(lon2-lon1);
  const a = Math.sin(dLat/2)**2 + Math.cos(toRad(lat1))*Math.cos(toRad(lat2))*Math.sin(dLon/2)**2;
  const c = 2*Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R*c;
}
async function getUserPosition(){
  return new Promise(resolve=>{
    if(!navigator.geolocation) return resolve(null);
    navigator.geolocation.getCurrentPosition(
      p=>resolve({lat:p.coords.latitude, lon:p.coords.longitude}),
      _=>resolve(null),
      {enableHighAccuracy:false, timeout:5000}
    );
  });
}
function directionsLink(loc){
  if(loc.lat && loc.lon){
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(loc.name)}&query=${loc.lat},${loc.lon}`;
  }
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(loc.address||loc.name)}`;
}
function buildTagPills(tags){ return (tags||[]).map(t=>`<span class="tag">${t}</span>`).join(""); }
function priceToHtml(p){ return `<span class="tag price">${p||"$$"}</span>`; }
function todayHours(loc){ return (loc.hours && loc.hours[dayKey]) || "Closed"; }

function render(list, userPos){
  const enriched = list.map(loc=>{
    const hours = todayHours(loc);
    const open = isOpenNow(hours);
    let distance = null;
    if(userPos && loc.lat && loc.lon){
      distance = haversineMi(userPos.lat, userPos.lon, loc.lat, loc.lon);
    }
    return {...loc, open, distance, today: hours};
  });
  enriched.sort((a,b)=> (b.open - a.open));
  const wrap = document.getElementById("list");
  wrap.innerHTML = enriched.map(loc=>{
    const dotClass = loc.open ? "open" : "closed";
    const cardClass = loc.open ? "card open" : "card closed";
    const dist = (loc.distance!=null) ? `${loc.distance.toFixed(2)} mi` : "";
    const tagsHtml = buildTagPills(loc.tags) + priceToHtml(loc.price);
    return `<article class="${cardClass}">
      <div class="card-header">
        <div class="badge"><span class="dot ${dotClass}"></span> ${loc.open?"Open":"Closed"}</div>
        <div class="price-pill">${dist}</div>
      </div>
      <div class="name">${loc.name}</div>
      <div class="meta">${tagsHtml}</div>
      <div class="hours"><strong>Today:</strong> ${loc.today}</div>
      <div class="address">${loc.address||""}</div>
      <div class="btn-wrap">
        <a class="btn" href="${directionsLink(loc)}" target="_blank" rel="noopener">Get Directions</a>
      </div>
    </article>`;
  }).join("");
}

async function init(){
  const userPos = await getUserPosition();
  render(LOCATIONS, userPos);
  // Daily refresh scaffold - ready for future live updates
  const stamp = new Date().toDateString();
  localStorage.setItem("pd-last-seen", stamp);
}

document.addEventListener("DOMContentLoaded", init);
