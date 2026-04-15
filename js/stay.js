const modal = document.getElementById("stayModal");
const modalImg = document.getElementById("modalImg");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");
const closeBtn = document.querySelector(".close-btn");

const stayData = {
    stayHotel: {
        title: "Grand Hotel Suite",
        desc: "모든 객실에서 광활한 설경을 감상할 수 있는 그랜드 호텔은 최고급 침구류와 어메니티를 제공하여 최상의 휴식을 보장합니다.",
        img: "img/main09.jpg"
    },
    stayLodge: {
        title: "Mountain Lodge",
        desc: "나무 향 가득한 별장 타입의 숙소로, 가족이나 단체 여행객이 프라이빗하게 눈 덮인 숲속의 낭만을 즐기기에 최적화되어 있습니다.",
        img: "img/main10.jpg"
    },
    stayDining: {
        title: "Dining & Lounge",
        desc: "통유리 너머로 리조트의 전경을 보며 특급 셰프의 제철 요리를 맛보세요. 저녁에는 엄선된 와인과 함께 재즈 공연을 즐길 수 있습니다.",
        img: "img/main12.jpg"
    },
    staySpa: {
        title: "Well-being Spa",
        desc: "스키와 보딩 후 지친 근육을 풀어주는 야외 노천탕과 천연 아로마 사우나 시설로 몸과 마음의 피로를 완벽하게 날려보세요.",
        img: "img/main15.jpg"
    }
};

// 모든 stay-item에 클릭 이벤트 부여
document.querySelectorAll(".stay-item").forEach(item => {
    item.addEventListener("click", () => {
        const data = stayData[item.id];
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