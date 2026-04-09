// ─────────────────────────────────────────────────────────────
// VOYARA — Travel Route Planner  |  All 26 destinations
// ─────────────────────────────────────────────────────────────
mapboxgl.accessToken = 'pk.eyJ1IjoiYXJpdHJhZ2hvc2gyMDA1IiwiYSI6ImNtbGwyZ3F0djAzZTkzZHM2NGRqbmx2M2kifQ.8wTtFQTIlfbE3lslQmiyXg';

// Full destination dataset — coords, station codes, warnings, booking slugs
const destinations = {
    goa:              { name:'Goa',               coords:[73.8278,15.4909],  railhead:'MAO',  redbusTo:'goa',               warning:'' },
    pondicherry:      { name:'Pondicherry',        coords:[79.8083,11.9343],  railhead:'VM',   redbusTo:'pondicherry',        warning:'Nearest major railhead is Villupuram (40 km). Take a bus or cab for the last stretch.' },
    ooty:             { name:'Ooty',               coords:[76.9405,11.3006],  railhead:'MTP',  redbusTo:'ooty',               warning:'Train ends at Mettupalayam. Take the Nilgiri Mountain Railway or a cab for the final leg.' },
    munnar:           { name:'Munnar',             coords:[77.0595,10.0892],  railhead:'AWY',  redbusTo:'munnar',             warning:'Nearest railhead is Aluva (110 km). Book a cab or KSRTC bus from Ernakulam.' },
    kochi:            { name:'Kochi',              coords:[76.2673,9.9312],   railhead:'ERN',  redbusTo:'kochi',              warning:'' },
    mysore:           { name:'Mysore',             coords:[76.6394,12.2958],  railhead:'MYS',  redbusTo:'mysore',             warning:'' },
    hampi:            { name:'Hampi',              coords:[76.4600,15.3350],  railhead:'HPT',  redbusTo:'hampi',              warning:'Nearest railhead is Hospet (13 km). Auto-rickshaws and cabs available.' },
    madurai:          { name:'Madurai',            coords:[78.1198,9.9252],   railhead:'MDU',  redbusTo:'madurai',            warning:'' },
    alleppey:         { name:'Alleppey',           coords:[76.3388,9.4981],   railhead:'ALLP', redbusTo:'alleppey',           warning:'' },
    kanyakumari:      { name:'Kanyakumari',        coords:[77.5385,8.0883],   railhead:'CAPE', redbusTo:'kanyakumari',        warning:'' },
    thanjavur:        { name:'Thanjavur',          coords:[79.1378,10.7905],  railhead:'TJ',   redbusTo:'thanjavur',          warning:'' },
    kodaikanal:       { name:'Kodaikanal',         coords:[77.4892,10.2381],  railhead:'KQN',  redbusTo:'kodaikanal',         warning:'Nearest railhead is Kodaikanal Road (80 km). Frequent buses available.' },
    thekkady:         { name:'Thekkady',           coords:[77.1597,9.5916],   railhead:'KTYM', redbusTo:'thekkady',           warning:'Nearest railhead is Kottayam (114 km). KSRTC buses run regularly.' },
    mahabalipuram:    { name:'Mahabalipuram',      coords:[80.1927,12.6269],  railhead:'MAS',  redbusTo:'mahabalipuram',      warning:'Nearest major railhead is Chennai (60 km). Take East Coast Road bus or cab.' },
    varkala:          { name:'Varkala',            coords:[76.7160,8.7379],   railhead:'VAK',  redbusTo:'varkala',            warning:'' },
    chettinad:        { name:'Chettinad',          coords:[78.7380,10.1439],  railhead:'KKDI', redbusTo:'chettinad',          warning:'Nearest railhead is Karaikudi. Local autos to heritage mansions.' },
    wayanad:          { name:'Wayanad',            coords:[76.1320,11.6854],  railhead:'CLT',  redbusTo:'wayanad',            warning:'Nearest railhead is Kozhikode/Calicut (80 km). Frequent KSRTC buses.' },
    agra:             { name:'Agra',               coords:[78.0081,27.1767],  railhead:'AGC',  redbusTo:'agra',               warning:'' },
    jaipur:           { name:'Jaipur',             coords:[75.7873,26.9124],  railhead:'JP',   redbusTo:'jaipur',             warning:'' },
    varanasi:         { name:'Varanasi',           coords:[82.9739,25.3176],  railhead:'BSB',  redbusTo:'varanasi',           warning:'' },
    srinagar:         { name:'Srinagar',           coords:[74.7973,34.0837],  railhead:'JAT',  redbusTo:'srinagar',           warning:'No direct rail to Srinagar. Train to Jammu (JAT), then cab/flight (4–8 hrs).' },
    arunachalpradesh: { name:'Arunachal Pradesh',  coords:[93.3722,27.5860],  railhead:'NHLN', redbusTo:'itanagar',           warning:'Nearest railhead is Naharlagun. Inner Line Permit required for entry.' },
    ranthambore:      { name:'Ranthambore',        coords:[76.5026,26.0173],  railhead:'SWM',  redbusTo:'ranthambore',        warning:'Nearest railhead is Sawai Madhopur. Cabs available to the national park gate.' },
    jodhpur:          { name:'Jodhpur',            coords:[73.0243,26.2389],  railhead:'JU',   redbusTo:'jodhpur',            warning:'' },
    kaziranga:        { name:'Kaziranga',          coords:[93.3722,26.5775],  railhead:'FKG',  redbusTo:'kaziranga',          warning:'Nearest railhead is Furkating or Jakhalabandha. Cab needed for final stretch.' },
    gangtok:          { name:'Gangtok',            coords:[88.6138,27.3389],  railhead:'NJP',  redbusTo:'gangtok',            warning:'No rail to Gangtok. Train to New Jalpaiguri (NJP), then shared jeep (~4 hrs).' },
};

// Source cities — major hubs (used when user picks source manually or for booking)
const sourceCities = {
    chennai:   { name:'Chennai',        trainCode:'MAS',  redbusFrom:'chennai',   coords:[80.2707, 13.0827] },
    bangalore: { name:'Bangalore',      trainCode:'SBC',  redbusFrom:'bengaluru', coords:[77.5946, 12.9716] },
    hyderabad: { name:'Hyderabad',      trainCode:'HYB',  redbusFrom:'hyderabad', coords:[78.4867, 17.3850] },
    mumbai:    { name:'Mumbai',         trainCode:'CSTM', redbusFrom:'mumbai',    coords:[72.8777, 19.0760] },
    delhi:     { name:'Delhi',         trainCode:'NDLS', redbusFrom:'delhi',     coords:[77.1025, 28.7041] },
    kolkata:   { name:'Kolkata',        trainCode:'KOAA', redbusFrom:'kolkata',   coords:[88.3639, 22.5726] },
    pune:      { name:'Pune',           trainCode:'PUNE', redbusFrom:'pune',      coords:[73.8567, 18.5204] },
    ahmedabad: { name:'Ahmedabad',      trainCode:'ADI',  redbusFrom:'ahmedabad', coords:[72.5714, 23.0225] },
    jaipur:    { name:'Jaipur',         trainCode:'JP',   redbusFrom:'jaipur',    coords:[75.7873, 26.9124] },
    kochi:     { name:'Kochi',          trainCode:'ERN',  redbusFrom:'kochi',     coords:[76.2673,  9.9312] },
};

let sourceCoords = null;
let sourceCityKey = '';
let destMarker = null;
let sourceMarker = null;

// ── Populate source dropdown ────────────────────────────────────
const srcSel = document.getElementById('source-select');
Object.entries(sourceCities).forEach(([key, s]) => {
    const opt = document.createElement('option');
    opt.value = key;
    opt.textContent = s.name;
    srcSel.appendChild(opt);
});

// ── Populate destination dropdown ──────────────────────────────
const destSel = document.getElementById('destination-select');
Object.entries(destinations).forEach(([key, d]) => {
    const opt = document.createElement('option');
    opt.value = key;
    opt.textContent = d.name;
    opt.dataset.name = d.name.toLowerCase();
    destSel.appendChild(opt);
});

// ── Filter destination by search text ─────────────────────────
function filterDestinations() {
    const q = document.getElementById('dest-search').value.toLowerCase().trim();
    Array.from(destSel.options).forEach(opt => {
        if (!opt.value) return;
        opt.hidden = q.length > 0 && !opt.dataset.name.includes(q);
    });
    const visible = Array.from(destSel.options).filter(o => o.value && !o.hidden);
    if (visible.length === 1) { destSel.value = visible[0].value; calculateRoute(); }
}

// ── Map init ───────────────────────────────────────────────────
const map = new mapboxgl.Map({
    container: 'map',
    style: 'mapbox://styles/mapbox/streets-v12',
    center: [78.9629, 20.5937],
    zoom: 4
});
map.addControl(new mapboxgl.NavigationControl(), 'bottom-right');

// ── Auto-detect user's nearest source city ─────────────────────
navigator.geolocation.getCurrentPosition(
    pos => {
        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;

        // Find nearest source city
        let nearest = 'chennai', minDist = Infinity;
        for (const [key, city] of Object.entries(sourceCities)) {
            const d = Math.hypot(lat - city.coords[1], lng - city.coords[0]);
            if (d < minDist) { minDist = d; nearest = key; }
        }
        srcSel.value = nearest;
        sourceCityKey = nearest;
        sourceCoords = sourceCities[nearest].coords;

        // Drop a marker at detected location
        sourceMarker = new mapboxgl.Marker({ color: '#FF6B6B' })
            .setLngLat([lng, lat])
            .setPopup(new mapboxgl.Popup().setHTML('<b>Your location</b>'))
            .addTo(map);
        map.flyTo({ center: [lng, lat], zoom: 7 });
    },
    () => {
        // Default to Chennai if denied
        srcSel.value = 'chennai';
        sourceCityKey = 'chennai';
        sourceCoords = sourceCities.chennai.coords;
    },
    { enableHighAccuracy: true }
);

// ── When source changes ────────────────────────────────────────
srcSel.addEventListener('change', () => {
    sourceCityKey = srcSel.value;
    const city = sourceCities[sourceCityKey];
    sourceCoords = city.coords;

    if (sourceMarker) sourceMarker.remove();
    sourceMarker = new mapboxgl.Marker({ color: '#FF6B6B' })
        .setLngLat(city.coords)
        .setPopup(new mapboxgl.Popup().setHTML(`<b>${city.name}</b><br><small>Source city</small>`))
        .addTo(map);

    calculateRoute();
});

// ── Route calculation ──────────────────────────────────────────
async function calculateRoute() {
    const destKey = destSel.value;
    if (!destKey || !sourceCoords) return;

    const destData = destinations[destKey];
    const from = sourceCoords;
    const to   = destData.coords;

    const url = `https://api.mapbox.com/directions/v5/mapbox/driving/${from[0]},${from[1]};${to[0]},${to[1]}?geometries=geojson&access_token=${mapboxgl.accessToken}`;

    try {
        const data = await (await fetch(url)).json();
        if (!data.routes || !data.routes.length) throw new Error('No route found');
        const route = data.routes[0];

        // Draw / update route line
        if (map.getSource('route')) {
            map.getSource('route').setData({ type:'Feature', geometry:route.geometry });
        } else {
            map.addLayer({
                id:'route', type:'line',
                source:{ type:'geojson', data:{ type:'Feature', geometry:route.geometry } },
                layout:{ 'line-join':'round', 'line-cap':'round' },
                paint:{ 'line-color':'#8B4513', 'line-width':5, 'line-opacity':0.85 }
            });
        }

        // Destination marker
        if (destMarker) destMarker.remove();
        destMarker = new mapboxgl.Marker({ color: '#8B4513' })
            .setLngLat(to)
            .setPopup(new mapboxgl.Popup().setHTML(`<b>${destData.name}</b>`))
            .addTo(map);

        // Fit both points in view
        const bounds = new mapboxgl.LngLatBounds();
        bounds.extend(from); bounds.extend(to);
        map.fitBounds(bounds, { padding: 80 });

        // Update stats
        document.getElementById('distance-text').textContent = `${(route.distance / 1000).toFixed(0)} km`;
        document.getElementById('duration-text').textContent = `${(route.duration / 3600).toFixed(1)} hrs`;

        // Train warning
        const warnEl = document.getElementById('train-warning');
        if (destData.warning) {
            document.getElementById('warning-text').textContent = destData.warning;
            warnEl.classList.remove('hidden');
        } else {
            warnEl.classList.add('hidden');
        }

        document.getElementById('stats-container').classList.remove('hidden');
        document.getElementById('actions-container').classList.remove('hidden');

    } catch (e) {
        console.error(e);
    }
}

// ── Deep-link booking ──────────────────────────────────────────
function getDateStr(offsetDays = 1) {
    const d = new Date();
    d.setDate(d.getDate() + offsetDays);
    const dd   = String(d.getDate()).padStart(2, '0');
    const mm   = String(d.getMonth() + 1).padStart(2, '0');
    const yyyy = d.getFullYear();
    return { dmy:`${dd}-${mm}-${yyyy}`, ymd:`${yyyy}${mm}${dd}` };
}

function bookBus() {
    const destKey = destSel.value;
    if (!destKey || !sourceCityKey) { alert('Please select both source and destination first.'); return; }
    const dest = destinations[destKey];
    const orig = sourceCities[sourceCityKey];
    const date = getDateStr(1);
    window.open(`https://www.redbus.in/bus-tickets/${orig.redbusFrom}-to-${dest.redbusTo}/${date.dmy}`, '_blank');
}

function bookTrain() {
    const destKey = destSel.value;
    if (!destKey || !sourceCityKey) { alert('Please select both source and destination first.'); return; }
    const dest = destinations[destKey];
    const orig = sourceCities[sourceCityKey];
    const date = getDateStr(1);
    window.open(`https://www.ixigo.com/search/result/train/${orig.trainCode}/${dest.railhead}/${date.ymd}/1/0/0/NONE`, '_blank');
}

function bookCab() {
    const destKey = destSel.value;
    if (!destKey) { alert('Please select a destination first.'); return; }
    const dest = destinations[destKey];
    const src  = sourceCoords;
    const url  = `https://m.uber.com/ul/?action=setPickup&pickup[latitude]=${src[1]}&pickup[longitude]=${src[0]}&dropoff[latitude]=${dest.coords[1]}&dropoff[longitude]=${dest.coords[0]}&dropoff[nickname]=${encodeURIComponent(dest.name)}`;
    window.open(url, '_blank');
}
