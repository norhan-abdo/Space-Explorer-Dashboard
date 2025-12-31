// WRITE YOUR JS CODE HERE

var links = Array.from(document.querySelector('nav').children)
console.log(links)
var sections = Array.from(document.querySelectorAll('section'))
console.log(sections)
var mainLunch = document.getElementById('featured-launch')
var allLaunches = document.getElementById('launches-grid')
var allplanets = document.getElementById('planets-grid')
var planetDetailName = document.getElementById('planet-detail-name')
var planetDetailImage = document.getElementById('planet-detail-image')
var planetDetailDescription = document.getElementById('planet-detail-description')
var planetDistance = document.getElementById('planet-distance')
var planetRadius = document.getElementById('planet-radius')
var planetMass = document.getElementById('planet-mass')
var planetDensity = document.getElementById('planet-density')
var planetOrbitalPeriod = document.getElementById('planet-orbital-period')
var planetRotation = document.getElementById('planet-rotation')
var planetMoons = document.getElementById('planet-moons')
var planetGravity = document.getElementById('planet-gravity')
var planetDiscoverer = document.getElementById('planet-discoverer')
var planetDiscoveryDate = document.getElementById('planet-discovery-date')
var planetBodyType = document.getElementById('planet-body-type')
var planetVolume = document.getElementById('planet-volume')
var fact1 = document.getElementById('fact1')
var fact2 = document.getElementById('fact2')
var fact3 = document.getElementById('fact3')
var fact4 = document.getElementById('fact4')
var planetPerihelion = document.getElementById('planet-perihelion')
var planetAphelion = document.getElementById('planet-aphelion')
var planetEccentricity = document.getElementById('planet-eccentricity')
var planetInclination = document.getElementById('planet-inclination')
var planetAxialTilt = document.getElementById('planet-axial-tilt')
var planetTemp = document.getElementById('planet-temp')
var planetEscape = document.getElementById('planet-escape')




var sectionIndex;
for (var i = 0; i < links.length; i++) {

    links[i].addEventListener('click', function () {

        for (var j = 0; j < sections.length; j++) {

            sections[j].classList.add('hidden')

        }
        for (var k = 0; k < links.length; k++) {

            links[k].classList.add('text-slate-300', 'hover:bg-slate-800')
            links[k].classList.remove('bg-blue-500/10', 'text-blue-400')

        }

        sectionIndex = links.indexOf(this)
        this.classList.remove('text-slate-300', 'hover:bg-slate-800');
        this.classList.add('bg-blue-500/10', 'text-blue-400')
        sections[sectionIndex].classList.remove('hidden')
        getLaunches();
    })
}

var launches = [];
async function getLaunches() {

    var response = await fetch('https://lldev.thespacedevs.com/2.3.0/launches/upcoming/?limit=10');
    var launchesData = await response.json();
    launches = launchesData.results
    console.log(launches)
    displayLunches();
    getPlanets();
}

function displayLunches() {

    mainLunch.innerHTML = `

  <div
        class="relative bg-slate-800/30 border border-slate-700 rounded-3xl overflow-hidden group hover:border-blue-500/50 transition-all">
        <div
            class="absolute inset-0 bg-linear-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity">
        </div>
        <div class="relative grid grid-cols-1 lg:grid-cols-2 gap-6 p-8">
            <div class="flex flex-col justify-between">
                <div>
                    <div class="flex items-center gap-3 mb-4">
                        <span
                            class="px-4 py-1.5 bg-blue-500/20 text-blue-400 rounded-full text-sm font-semibold flex items-center gap-2">
                            <i class="fas fa-star"></i>
                            Featured Launch
                        </span>
                        <span class="px-4 py-1.5 bg-green-500/20 text-green-400 rounded-full text-sm font-semibold">
                            Go
                        </span>
                    </div>
                    <h3 class="text-3xl font-bold mb-3 leading-tight">
                    ${launches[0].name}
                    </h3>
                    <div class="flex flex-col xl:flex-row xl:items-center gap-4 mb-6 text-slate-400">
                        <div class="flex items-center gap-2">
                            <i class="fas fa-building"></i>
                            <span>${launches[0].launch_service_provider.name}</span>
                        </div>
                        <div class="flex items-center gap-2">
                            <i class="fas fa-rocket"></i>
                            <span>${launches[0].rocket.configuration.full_name}</span>
                        </div>
                    </div>
                 <div class="hidden">
                    <div
                        class="  inline-flex items-center  gap-3 px-6 py-3 bg-linear-to-r from-blue-500/20 to-purple-500/20 rounded-xl mb-6">
                        <i class="fas fa-clock text-2xl text-blue-400"></i>
                        <div >
                            <p class="text-2xl font-bold text-blue-400">2</p>
                            <p class="text-xs text-slate-400">Days Until Launch</p>
                        </div>
                    </div>
                 </div>
                    <div class="grid xl:grid-cols-2 gap-4 mb-6">
                        <div class="bg-slate-900/50 rounded-xl p-4">
                            <p class="text-xs text-slate-400 mb-1 flex items-center gap-2">
                                <i class="fas fa-calendar"></i>
                                Launch Date
                            </p>
                            <p class="font-semibold">${dateLongConvert(launches[0].net)}</p>
                        </div>
                        <div class="bg-slate-900/50 rounded-xl p-4">
                            <p class="text-xs text-slate-400 mb-1 flex items-center gap-2">
                                <i class="fas fa-clock"></i>
                                Launch Time
                            </p>
                            <p class="font-semibold">${timeConvert(launches[0].net)}</p>
                        </div>
                        <div class="bg-slate-900/50 rounded-xl p-4">
                            <p class="text-xs text-slate-400 mb-1 flex items-center gap-2">
                                <i class="fas fa-map-marker-alt"></i>
                                Location
                            </p>
                            <p class="font-semibold text-sm">${launches[0].pad.location.name}</p>
                        </div>
                        <div class="bg-slate-900/50 rounded-xl p-4">
                            <p class="text-xs text-slate-400 mb-1 flex items-center gap-2">
                                <i class="fas fa-globe"></i>
                                Country
                            </p>
                            <p class="font-semibold">${launches[0].pad.country.name}</p>
                        </div>
                    </div>
                    <p class="text-slate-300 leading-relaxed mb-6">
                       ${launches[0].mission.description}
                    </p>
                </div>
                <div class="flex flex-col md:flex-row gap-3">
                    <button
                        class="flex-1 self-start md:self-center px-6 py-3 bg-blue-500 rounded-xl hover:bg-blue-600 transition-colors font-semibold flex items-center justify-center gap-2">
                        <i class="fas fa-info-circle"></i>
                        View Full Details
                    </button>
                    <div class="icons self-end md:self-center">
                        <button class="px-4 py-3 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors">
                            <i class="far fa-heart"></i>
                        </button>
                        <button class="px-4 py-3 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors">
                            <i class="fas fa-bell"></i>
                        </button>
                    </div>
                </div>
            </div>
            <div class="relative">
                <div class="relative h-full min-h-[400px] rounded-2xl overflow-hidden bg-slate-900/50">
                    <!-- Placeholder image/icon since we can't load external images reliably without correct URLs -->
                    <div class="flex items-center justify-center h-full min-h-[400px] bg-slate-800">
                        <img src="${launches[0].image.image_url}" alt=""  onerror="this.src='https://cosmos-space-dashboard-route.vercel.app/images/launch-placeholder.png'" class="w-full h-full object-cover"/>
                    </div>
                    <div class="absolute inset-0 bg-linear-to-t from-slate-900 via-transparent to-transparent"></div>
                </div>
            </div>
        </div>
    </div>

`
    var cartouna = "";
    for (var i = 1; i < launches.length; i++) {

        cartouna += `

<div
            class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer">
            <div class="relative h-48 bg-slate-900/50 flex items-center justify-center overflow-hidden ">

                <img src="${launches[i].image.image_url}" alt=""  onerror="this.src='https://cosmos-space-dashboard-route.vercel.app/images/launch-placeholder.png'" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"/>

            <div class="absolute top-3 right-3">
                <span class="px-3 py-1 bg-green-500/90 text-white backdrop-blur-sm rounded-full text-xs font-semibold">
                ${launches[i].status.abbrev}  
                </span>
              </div>
            </div>
            <div class="p-5">
              <div class="mb-3">
                <h4 class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors">
                  ${launches[i].name}
                </h4>
                <p class="text-sm text-slate-400 flex items-center gap-2">
                  <i class="fas fa-building text-xs"></i>
                  ${launches[i].launch_service_provider.name}
                </p>
              </div>
              <div class="space-y-2 mb-4">
                <div class="flex items-center gap-2 text-sm">
                  <i class="fas fa-calendar text-slate-500 w-4"></i>
                  <span class="text-slate-300">${dateConvert(launches[i].net)}</span>
                </div>
                <div class="flex items-center gap-2 text-sm">
                  <i class="fas fa-clock text-slate-500 w-4"></i>
                  <span class="text-slate-300">${timeConvert(launches[i].net)}</span>
                </div>
                <div class="flex items-center gap-2 text-sm">
                  <i class="fas fa-rocket text-slate-500 w-4"></i>
                  <span class="text-slate-300"> ${launches[i].rocket.configuration.name}</span>
                </div>
                <div class="flex items-center gap-2 text-sm">
                  <i class="fas fa-map-marker-alt text-slate-500 w-4"></i>
                  <span class="text-slate-300 line-clamp-1"> ${launches[i].pad.location.name}</span>
                </div>
              </div>
              <div class="flex items-center gap-2 pt-4 border-t border-slate-700">
                <button
                  class="flex-1 px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold">
                  Details
                </button>
                <button class="px-3 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors">
                  <i class="far fa-heart"></i>
                </button>
              </div>
            </div>
          </div>

`
    }

    allLaunches.innerHTML = cartouna;
}

var planetsArr = [];
async function getPlanets() {

    var response = await fetch('https://solar-system-opendata-proxy.vercel.app/api/planets');

    var planetsData = await response.json();
    planetsArr = planetsData.bodies
    displayPlanets()
}
var cartounaPlanets = "";
function displayPlanets() {


    for (var i = 0; i < planetsArr.length; i++) {

        cartounaPlanets += `
       
        <div
            class="planet-card bg-slate-800/50 border border-slate-700 rounded-2xl p-4 transition-all cursor-pointer group"
            data-planet-id="mercury" style="--planet-color: #eab308" onmouseover="this.style.borderColor='#eab30880'"
            onmouseout="this.style.borderColor='#334155'">
            <div class="relative mb-3 h-24 flex items-center justify-center">
              <img class="w-20 h-20 object-contain group-hover:scale-110 transition-transform"
                src="${planetsArr[i].image}" />
            </div>
            <h4 class="font-semibold text-center text-sm">${planetsArr[i].englishName}</h4>
            <p class="text-xs text-slate-400 text-center">${convertKmToAU(planetsArr[i].semimajorAxis) + " AU"}</p>
          </div>
       `
    }

    allplanets.innerHTML = cartounaPlanets;
}



// بيحول توقيت الساعة اللى جيباه من ال api 
// لشكل يفهمه اليوزر 
function timeConvert(time) {

    var newTimeObj = new Date(time);

    var time = newTimeObj.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
        timeZone: "UTC",
        timeZoneName: "short"
    });
    return time
}

// بيحول  التاريخ اللى جيباه من ال api 
// لشكل يفهمه اليوزر 
function dateConvert(date) {

    var newdateObj = new Date(date);

    var date = newdateObj.toLocaleDateString("en-US", {
        month: "short",
        day: "2-digit",
        year: "numeric"
    });
    return date
}
function dateLongConvert(date) {

    var newdateObj = new Date(date);

    var date = newdateObj.toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "2-digit",
        year: "numeric"
    });
    return date
}

function convertKmToAU(km) {

    const AU_IN_KM = 149597870.7; // 1 AU in KM
    var AUAfterFixed = (km / AU_IN_KM).toFixed(2)
    return AUAfterFixed;

}

allplanets.addEventListener("click", function (e) {
    if (e.target.closest(".planet-card")) {
        var card = e.target.closest(".planet-card");
        var currentCard;
        for (var i = 0; i < planetsArr.length; i++) {
            console.log(planetsArr[i].englishName)
            if ((card.querySelector("h4").textContent) == (planetsArr[i].englishName))
                currentCard = planetsArr[i]

        }

        planetDetailName.innerHTML = currentCard.englishName;
        planetDetailImage.src = currentCard.image;
        planetDetailDescription.innerHTML = currentCard.description;
        planetDistance.innerHTML = (currentCard.semimajorAxis / 1000000).toFixed(1) + "M km";
        planetRadius.innerHTML = currentCard.meanRadius + " km";
        planetMass.innerHTML = currentCard.mass.massValue + " × 10^" + currentCard.mass.massExponent + " kg";
        planetDensity.innerHTML = currentCard.density + " g/cm³";
        planetOrbitalPeriod.innerHTML = (currentCard.sideralOrbit).toFixed(2) + " days";
        planetRotation.innerHTML = currentCard.sideralRotation + " hours";
        planetMoons.innerHTML = currentCard.moons.length;
        planetGravity.innerHTML = currentCard.gravity + " m/s²";
        if (currentCard.discoveredBy == "") {
            planetDiscoverer.innerHTML = "Known since antiquity"
        }
        else {

            planetDiscoverer.innerHTML = currentCard.discoveredBy;

        }
        if (currentCard.discoveryDate == "") {
            planetDiscoveryDate.innerHTML = "Ancient times"
        }
        else {

            planetDiscoveryDate.innerHTML = currentCard.discoveryDate;

        }
        planetBodyType.innerHTML = currentCard.bodyType;
        planetVolume.innerHTML = currentCard.vol.volValue + " × 10^" + currentCard.vol.volExponent + " km³";

        fact1.innerHTML = "Mass: " + currentCard.mass.massValue + " × 10^" + currentCard.mass.massExponent + " kg";
        fact2.innerHTML = "Surface gravity: " + currentCard.gravity + " m/s²";
        fact3.innerHTML = "Density: " + currentCard.density + " g/cm³";
        fact4.innerHTML = "Axial tilt: " + currentCard.axialTilt + "°"

        planetPerihelion.innerHTML = (currentCard.perihelion / 1000000).toFixed(1) + "M km"
        planetAphelion.innerHTML = (currentCard.aphelion / 1000000).toFixed(1) + "M km"
        planetEccentricity.innerHTML = (currentCard.eccentricity).toFixed(5)
        planetInclination.innerHTML = (currentCard.inclination).toFixed(2) + "°";
        planetAxialTilt.innerHTML = currentCard.axialTilt + "°";
        planetTemp.innerHTML = (currentCard.avgTemp - 273) + "°C";
        planetEscape.innerHTML = (currentCard.escape / 1000).toFixed(2) + " km/s";


    }
});


// today in space section 

// get date for Today in Space
let apodData = null;

// GET TODAY DATE IN YYYY-MM-DD

function getTodayDate() {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const dd = String(today.getDate()).padStart(2, "0");
    return `${yyyy}-${mm}-${dd}`;

}
// DISPLAY  DATA

function displayAPODData(data) {
    const apodImage = document.getElementById("apod-image");
    apodImage.src = data.url;
    apodImage.alt = data.title;

    const apodTitle = document.getElementById("apod-title");
    const apodDate = document.getElementById("apod-date");
    const apodDateDetail = document.getElementById("apod-date-detail");
    const apodDateSpan = document.querySelector(".date-input-wrapper span");
    const apodDateInfo = document.getElementById('apod-date-info')

    apodTitle.innerHTML = data.title;
    apodDate.innerHTML = `Astronomy Picture of the Day - ${new Date(data.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}`;
    apodDateInfo.innerHTML = new Date(data.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
    apodDateDetail.innerHTML = new Date(data.date).toLocaleDateString("en-US");
    apodDateSpan.innerHTML = new Date(data.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

    const apodExplanation = document.getElementById("apod-explanation");
    apodExplanation.innerHTML = data.explanation;

    const apodCopyright = document.getElementById("apod-copyright");
    apodCopyright.innerHTML = data.copyright ? `© ${data.copyright}` : "© NASA";

}
// get data
async function fetchAPOD(date) {
    const apiKey = "JdCFyIgcOThtQBLztaMgaMRrTcpKFr3gC8gTm1NN";
    const url = ` https://api.nasa.gov/planetary/apod?api_key=${apiKey}&date=${date}`;

    const loading = document.getElementById("apod-loading");
    const apodImage = document.getElementById("apod-image");

    apodImage.src = "";
    apodImage.classList.add("hidden");

    loading.classList.remove("hidden");

    try {
        const res = await fetch(url);
        const data = await res.json();
        apodImage.classList.remove("hidden");
        apodData = data;

        loading.classList.add("hidden");

        if (data.code) {
            console.error("API Error:", data.msg);
            loading.querySelector("p").textContent = "Data not found.";
            return;
        }

        displayAPODData(data);
    } catch (e) {
        console.error("Fetch error:", e);
        loading.querySelector("p").textContent = "Failed to load data.";
    }
}


// INIT APOD 

function initAPOD() {
    const dateInput = document.getElementById("apod-date-input");
    const loadBtn = document.getElementById("load-date-btn");
    const todayBtn = document.getElementById("today-apod-btn");
    const viewFullBtn = document.getElementById("view-full-btn"); // الزرار الجديد

    const today = getTodayDate();
    dateInput.value = today;
    dateInput.max = getTodayDate();

    fetchAPOD(today);

    loadBtn.addEventListener("click", () => {
        const selectedDate = dateInput.value;
        if (selectedDate) fetchAPOD(selectedDate);
    });

    todayBtn.addEventListener("click", () => {
        dateInput.value = today;
        fetchAPOD(today);
    });

    viewFullBtn.addEventListener("click", () => {
        if (apodData && apodData.url) {
            window.open(apodData.url, "_blank");
        } else {
            alert("الصورة غير متاحة حاليا.");
        }
    });
}



// CALL INIT

initAPOD();