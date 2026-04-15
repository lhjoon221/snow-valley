const modal = document.getElementById("locModal");
const modalImg = document.getElementById("modalImg");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");
const closeBtn = document.querySelector(".close-btn");

const locData = {
    locCar: {
        title: "Smart Parking Guide",
        desc: "수도권 어디서든 1시간이면 도착! 3,000대를 수용할 수 있는 광폭 주차 공간과 전기차 충전 스테이션을 완비하여 자차 이용 고객님께 최상의 편의를 제공합니다.",
        img: "img/main08.jpg"
    },
    locShuttle: {
        title: "Free Shuttle Bus",
        desc: "강남, 잠실, 신촌 등 서울 주요 거점과 경기권 전역을 연결하는 무료 셔틀버스를 운영합니다. 시즌 중에는 실시간 배차 간격을 확인하여 더욱 편리하게 이용하세요.",
        img: "img/main07.jpg"
    },
    locTrain: {
        title: "KTX & Express Train",
        desc: "청량리역에서 KTX를 이용하시면 스노우 밸리역까지 단 45분! 역 앞에서 리조트까지 운행하는 전용 셔틀버스가 여러분의 도착 시간에 맞춰 상시 대기 중입니다.",
        img: "img/main06.jpg"
    }
};

document.querySelectorAll(".trans-item").forEach(item => {
    item.addEventListener("click", () => {
        const data = locData[item.id];
        modalImg.src = data.img;
        modalTitle.innerText = data.title;
        modalDesc.innerText = data.desc;
        modal.style.display = "flex";
    });
});

closeBtn.onclick = () => { modal.style.display = "none"; };
window.onclick = (event) => { if (event.target == modal) modal.style.display = "none"; };
// 햄버거 메뉴 제어 코드 추가
const menu = document.querySelector('#mobile-menu');
const menuLinks = document.querySelector('.nav-menu');

menu.addEventListener('click', function() {
    menu.classList.toggle('is-active');
    menuLinks.classList.toggle('active');
});
document.querySelector('.map-container').addEventListener('click', function() {
    this.classList.add('active');
});