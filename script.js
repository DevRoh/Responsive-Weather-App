const userTab = document.querySelector("[data-userWeather]");
const searchTab = document.querySelector("[data-searchWeather]")
const userContainer = document.querySelector(".weather-container");
const grantLocationContainer = document.querySelector(".grant-location-container");
const searchForm = document.querySelector("[data-searchForm]");
const loadingScreen = document.querySelector(".loading-container");
const userInfoContainer = document.querySelector(".user-info-container");

// Initial Variables
let currentTab = userTab;
const API_KEY = "5c1851542c99bfb488dbb64c63899759";
currentTab.classList.add("current-tab");
getfromSessionStorage();

//Tab switching Function

function switchTab (clickedTab) {
    if(clickedTab != currentTab) {
        currentTab.classList.remove("current-tab");
        currentTab = clickedTab;
        currentTab.classList.add("current-tab");

        if(!searchForm.classList.contains('active')) {
            userInfoContainer.classList.remove('active');
            grantLocationContainer.classList.remove('active');
            searchForm.classList.add('active');
        }
        else { // in The search tab and want to switch to userTab
            searchForm.classList.remove('active');
            userInfoContainer.classList.remove('active');

            //Now in the your weather tab so now the weather info of user should display now check local storage first
            //For coordinates, if we saved from there
            getfromSessionStorage();

        }
    }
}



userTab.addEventListener('click',()=> {
    //Pass Clicked tab as input parameter
    switchTab(userTab)
})

searchTab.addEventListener('click',()=> {
    //Pass Clicked tab as input parameter
    switchTab(searchTab)
})

//Function to check if coordinates are present in session storage
function getfromSessionStorage() {
    const localCoordinates = sessionStorage.getItem("user-coordinates")
    if(!localCoordinates) {
        //If we dont get the local coordinates
        grantLocationContainer.classList.add("active");

    }
    else {
        const coordinates = JSON.parse(localCoordinates);
        fetchUserWeatherInfo(coordinates);
    }
}   

async function fetchUserWeatherInfo(coordinates) {
    const{lat,lon} = coordinates;
    //Make grantcontainer invisible
    grantLocationContainer.classList.remove('active');
    //Make loader visible
    loadingScreen.classList.add('active')

    //API Call

    try {
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric
`);
        const data = await response.json();
        loadingScreen.classList.remove('active');
        userInfoContainer.classList.add('active');
        renderWeatherInfo(data);
    }
    catch(e) {
        loadingScreen.classList.remove('active');
    }
}


function renderWeatherInfo(weatherInfo) {
    //Firstly we have to fetch the element

    const cityName = document.querySelector("[data-cityName]")
    const countryIcon = document.querySelector("[data-countryIcon]")
    const desc = document.querySelector("[data-weatherDesc]");
    const weatherIcon = document.querySelector("[data-weatherIcon]")
    const temp = document.querySelector("[data-temp]")
    const windSpeed = document.querySelector("[data-windSpeed]")
    const humidity = document.querySelector("[data-humidity]")
    const cloud = document.querySelector("[data-cloudiness]")

    //Fetch values from weather info object and put that to the variables
    cityName.innerText = weatherInfo?.name;
    countryIcon.src = `https://flagcdn.com/144x108/${weatherInfo?.sys?.country.toLowerCase()}.png`;
    desc.innerText = weatherInfo?.weather?.[0]?.description;
    weatherIcon.src = `http://openweathermap.org/img/w/${weatherInfo?.weather?.[0]?.icon}.png`
    temp.innerText = `${weatherInfo?.main?.temp} °C`;
    windSpeed.innerText = `${weatherInfo?.wind?.speed} m/s`;
    humidity.innerText = `${weatherInfo?.main?.humidity} %`;
    cloud.innerText = `${weatherInfo?.clouds?.all} %`;

}

function getlocation() {
    if(navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(showPosition);
    }
    else {
        alert("Location Access not available")
    }
}

function showPosition (position) {
    const userCoordinates = {
        lat: position.coords.latitude,
        lon: position.coords.longitude
    }

    sessionStorage.setItem("user-coordinates" , JSON.stringify(userCoordinates));
    fetchUserWeatherInfo(userCoordinates);
}

const grantAccessBtn = document.querySelector("[data-grantAccess]");
grantAccessBtn.addEventListener('click',getlocation);

const searchInput = document.querySelector("[data-searchInput]")

searchForm.addEventListener('submit',(e)=> {
    e.preventDefault();
    let cityName = searchInput.value;


    if(cityName==="")
        return;
    else
       fetchSearchWeatherInfo(cityName);
})

async function fetchSearchWeatherInfo(city) {
    loadingScreen.classList.add('active');
    userInfoContainer.classList.remove('active');
    grantLocationContainer.classList.remove('active');

    try {
        const response = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
);

            const data = await response.json();
            loadingScreen.classList.remove('active');
            userInfoContainer.classList.add('active');
            renderWeatherInfo(data);
    }
    catch(e) {

    }
}
