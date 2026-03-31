// JavaScript code to fetch and display country flags, and to filter them based on user input
const flagContainerDom = document.getElementById('flagContainer');
const urlFlags = 'https://restcountries.com/v3.1/all?fields=name,flags';
let dataFlags = [];
fetch(urlFlags)
    .then(response => {
        return response.json();//แปลงข้อมูลที่ได้จาก API เป็น JSON
    }).then(data => {
        displayFlags(data);
        dataFlags = data;
    })

function displayFlags(countries) {
    // Implementation for displaying flags
    countries.forEach(countries => {
        const element = ` <div>
                <img class="flag-img" src=${countries.flags.png} alt=${countries.name.common} >
                <div class="name">${countries.name.common}</div>
            </div>`;
        flagContainerDom.innerHTML += element;
    });
}

function onInputFlagSearch(event) {
    const search = event.target.value.toLowerCase();//รับค่าที่ผู้ใช้พิมพ์ในช่องค้นหาและแปลงเป็นตัวพิมพ์เล็ก
    if (search && flagContainerDom) {
        const filterCountries = dataFlags.filter(country => country.name.common.toLowerCase().includes(search.toLowerCase()));//กรองประเทศที่มีชื่อที่ตรงกับคำค้นหา
        flagContainerDom.innerHTML = '';//ล้างเนื้อหาปัจจุบันของ container ที่แสดงธง
        displayFlags(filterCountries);//แสดงเฉพาะประเทศที่ตรงกับคำค้นหา
    }
}