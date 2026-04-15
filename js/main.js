// 1. 모달 창에 필요한 요소들 가져오기
const modal = document.getElementById("resortModal");
const modalImg = document.getElementById("modalImg");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");
const closeBtn = document.querySelector(".close-btn");

// 2. 피그마 시안에 있던 사진별 상세 설명 데이터 (형준님이 골라주신 사진 테마에 맞춰 정리)
const resortData = {
    cardSlopes: {
        title: "Slopes 안내",
        desc: "초보자용 '옐로우'부터 전문가 전용 '챌린지'까지, 총 12개의 다이나믹한 슬로프가 당신의 실력에 딱 맞는 완벽한 코스를 제안합니다.",
        img: "img/main02.jpg"
    },
    cardLift: {
        title: "Lift & Gondola",
        desc: "최신식 초고속 리프트와 8인승 곤돌라 시스템을 도입하여 대기 시간을 획기적으로 줄였습니다. 더 많은 활주 시간을 보장해 드립니다.",
        img: "img/main05.jpg"
    },
    cardRental: {
        title: "Rental Shop",
        desc: "매 시즌 관리되는 최신형 프리미엄 스키와 보드 세트, 그리고 철저한 살균 시스템으로 관리되는 고급 의류를 안심하고 렌탈하세요.",
        img: "img/main13.jpg"
    },
    cardSled: {
        title: "Snow Sled",
        desc: "온 가족이 함께 즐길 수 있는 국내 최장 눈썰매장! 안전 요원이 상시 배치되어 있어 아이들도 안심하고 스릴을 즐길 수 있습니다.",
        img: "img/main14.jpg"
    }
};

// 3. 모든 리조트 카드에 클릭 이벤트 걸기
document.querySelectorAll(".resort-card").forEach(card => {
    card.addEventListener("click", () => {
        const cardId = card.id; // 클릭한 카드의 ID (예: cardSlopes)
        const data = resortData[cardId]; // ID에 맞는 데이터 가져오기

        // 모달 창에 데이터 채워넣기
        modalImg.src = data.img;
        modalTitle.innerText = data.title;
        modalDesc.innerText = data.desc;

        // 모달 창 보여주기
        modal.style.display = "flex";
    });
});

// 4. 닫기 버튼 클릭 시 모달 숨기기
closeBtn.onclick = () => {
    modal.style.display = "none";
};

// 5. 모달 바깥 어두운 배경 클릭 시 닫기
window.onclick = (event) => {
    if (event.target == modal) {
        modal.style.display = "none";
    }
};
// 햄버거 메뉴 제어
const menu = document.querySelector('#mobile-menu');
const menuLinks = document.querySelector('.nav-menu');

menu.addEventListener('click', function() {
    menu.classList.toggle('is-active'); // 햄버거 아이콘 애니메이션
    menuLinks.classList.toggle('active'); // 메뉴창 열기/닫기
});

// 메뉴 클릭 시 자동으로 닫히게 (선택사항)
document.querySelectorAll('.nav-menu a').forEach(n => n.addEventListener('click', () => {
    menu.classList.remove('is-active');
    menuLinks.classList.remove('active');
}));

// --- 아래는 기존 모달 코드 유지 ---
// const modal = document.getElementById("resortModal"); ...