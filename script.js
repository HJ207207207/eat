const restaurants = [
    { id: 1, name: "가보정", category: "한식", description: "전통 한정식", rating: 4.5, reviews: 234 },
    { id: 2, name: "강조김치찌개", category: "한식", description: "김치찌개 전문점", rating: 4.3, reviews: 567 },
    { id: 3, name: "강조불고기김치찌개", category: "한식", description: "불고기김치찌개 전문", rating: 4.4, reviews: 432 },
    { id: 4, name: "간식(피자)", category: "양식", description: "피자 전문점", rating: 4.2, reviews: 321 },
    { id: 5, name: "개수리막국수", category: "한식", description: "막국수와 수육", rating: 4.3, reviews: 456 },
    { id: 6, name: "거궁", category: "한식", description: "궁중요리 전문", rating: 4.6, reviews: 189 },
    { id: 7, name: "경성면옥", category: "한식", description: "평양냉면", rating: 4.5, reviews: 678 },
    { id: 8, name: "고다리 감동이 되다", category: "한식", description: "생선구이 전문", rating: 4.4, reviews: 543 },
    { id: 9, name: "구내식당", category: "한식", description: "정식 메뉴", rating: 3.8, reviews: 892 },
    { id: 10, name: "김치찌개", category: "한식", description: "김치찌개 전문", rating: 4.1, reviews: 421 },
    { id: 11, name: "남도예찬", category: "한식", description: "남도 음식 전문", rating: 4.5, reviews: 367 },
    { id: 12, name: "닭나무집", category: "한식", description: "닭요리 전문", rating: 4.2, reviews: 512 },
    { id: 13, name: "다인", category: "한식", description: "한정식", rating: 4.3, reviews: 298 },
    { id: 14, name: "담솥", category: "한식", description: "솥밥 전문점", rating: 4.4, reviews: 423 },
    { id: 15, name: "땀땀쌀국수", category: "베트남", description: "쌀국수 전문", rating: 4.3, reviews: 567 },
    { id: 16, name: "메콩타이", category: "태국", description: "태국 요리", rating: 4.2, reviews: 334 },
    { id: 17, name: "명헌", category: "한식", description: "전통 한식", rating: 4.5, reviews: 278 },
    { id: 18, name: "미케", category: "양식", description: "이탈리안 레스토랑", rating: 4.3, reviews: 412 },
    { id: 19, name: "미스터코다리", category: "한식", description: "코다리찜 전문", rating: 4.2, reviews: 523 },
    { id: 20, name: "물고기자리", category: "일식", description: "회와 초밥", rating: 4.4, reviews: 389 },
    { id: 21, name: "북경오리구이", category: "중식", description: "북경오리 전문", rating: 4.5, reviews: 467 },
    { id: 22, name: "분당만강원", category: "한식", description: "갈비 전문", rating: 4.3, reviews: 512 },
    { id: 23, name: "본당", category: "한식", description: "전통 한식당", rating: 4.1, reviews: 334 },
    { id: 24, name: "본도시락", category: "도시락", description: "프리미엄 도시락", rating: 4.2, reviews: 623 },
    { id: 25, name: "삼백돈 돈가츠", category: "일식", description: "돈가츠 전문", rating: 4.4, reviews: 789 },
    { id: 26, name: "삼부자갈비", category: "한식", description: "갈비 전문점", rating: 4.3, reviews: 456 },
    { id: 27, name: "샤브향", category: "한식", description: "샤브샤브", rating: 4.2, reviews: 378 },
    { id: 28, name: "세상의 모든 아침", category: "브런치", description: "브런치 카페", rating: 4.3, reviews: 512 },
    { id: 29, name: "소마바이네이처", category: "양식", description: "자연주의 레스토랑", rating: 4.4, reviews: 234 },
    { id: 30, name: "석문어", category: "한식", description: "문어요리 전문", rating: 4.2, reviews: 345 },
    { id: 31, name: "생어거스틴", category: "양식", description: "스테이크하우스", rating: 4.5, reviews: 423 },
    { id: 32, name: "심마니", category: "한식", description: "산채비빔밥", rating: 4.1, reviews: 289 },
    { id: 33, name: "알찬밥상", category: "한식", description: "백반 전문", rating: 4.0, reviews: 567 },
    { id: 34, name: "애슐리", category: "뷔페", description: "패밀리 레스토랑", rating: 3.9, reviews: 812 },
    { id: 35, name: "양산도", category: "한식", description: "향토 음식", rating: 4.2, reviews: 334 },
    { id: 36, name: "옴레스토랑", category: "양식", description: "프렌치 레스토랑", rating: 4.4, reviews: 267 },
    { id: 37, name: "오봉집", category: "한식", description: "전통 한식", rating: 4.3, reviews: 412 },
    { id: 38, name: "우사", category: "일식", description: "와규 전문점", rating: 4.6, reviews: 189 },
    { id: 39, name: "인더비엣", category: "베트남", description: "베트남 요리", rating: 4.2, reviews: 456 },
    { id: 40, name: "이춘복참치", category: "일식", description: "참치 전문점", rating: 4.5, reviews: 523 },
    { id: 41, name: "제대로 생태한마리", category: "한식", description: "생태찌개", rating: 4.3, reviews: 367 },
    { id: 42, name: "제주어부", category: "한식", description: "제주 해산물", rating: 4.4, reviews: 445 },
    { id: 43, name: "추오정남원추어탕", category: "한식", description: "추어탕 전문", rating: 4.1, reviews: 512 },
    { id: 44, name: "칸지고고", category: "중식", description: "사천요리", rating: 4.2, reviews: 378 },
    { id: 45, name: "코다리 감동이 되다", category: "한식", description: "코다리찜", rating: 4.3, reviews: 423 },
    { id: 46, name: "해우리", category: "한식", description: "해물요리 전문", rating: 4.4, reviews: 556 },
    { id: 47, name: "행궁정찬", category: "한식", description: "궁중요리", rating: 4.5, reviews: 234 },
    { id: 48, name: "호감당", category: "한식", description: "전통차와 한식", rating: 4.2, reviews: 312 },
    { id: 49, name: "호남묵은지", category: "한식", description: "묵은지 요리", rating: 4.3, reviews: 467 },
    { id: 50, name: "호접몽", category: "중식", description: "중화요리", rating: 4.1, reviews: 389 }
];

let excludedCategories = new Set();
let selectedRestaurants = new Set();

function init() {
    renderCategoryFilters();
    renderRestaurantList();
    setupEventListeners();
}

function renderCategoryFilters() {
    const categories = [...new Set(restaurants.map(r => r.category))];
    const filterContainer = document.getElementById('categoryFilters');
    
    categories.forEach(category => {
        const btn = document.createElement('button');
        btn.className = 'filter-btn active';
        btn.textContent = category;
        btn.onclick = () => toggleCategory(category);
        filterContainer.appendChild(btn);
    });
}

function toggleCategory(category) {
    const btn = event.target;
    
    if (excludedCategories.has(category)) {
        excludedCategories.delete(category);
        btn.classList.remove('excluded');
        btn.classList.add('active');
    } else {
        excludedCategories.add(category);
        btn.classList.add('excluded');
        btn.classList.remove('active');
    }
    
    renderRestaurantList();
}

function renderRestaurantList() {
    const container = document.getElementById('restaurantList');
    container.innerHTML = '';
    
    const filteredRestaurants = restaurants.filter(r => !excludedCategories.has(r.category));
    
    filteredRestaurants.forEach(restaurant => {
        const card = document.createElement('div');
        card.className = 'restaurant-card';
        if (selectedRestaurants.has(restaurant.id)) {
            card.classList.add('selected');
        }
        
        card.innerHTML = `
            <h3>${restaurant.name}</h3>
            <div class="restaurant-info">
                <span class="category">${restaurant.category}</span>
                <span class="rating">⭐ ${restaurant.rating} (${restaurant.reviews})</span>
            </div>
            <p class="description">${restaurant.description}</p>
        `;
        
        card.onclick = () => toggleRestaurantSelection(restaurant.id);
        container.appendChild(card);
    });
    
    const selectedBtn = document.getElementById('randomFromSelected');
    if (selectedRestaurants.size > 0) {
        selectedBtn.style.display = 'block';
    } else {
        selectedBtn.style.display = 'none';
    }
}

function toggleRestaurantSelection(id) {
    if (selectedRestaurants.has(id)) {
        selectedRestaurants.delete(id);
    } else {
        selectedRestaurants.add(id);
    }
    renderRestaurantList();
}

function getRandomRestaurant() {
    const availableRestaurants = restaurants.filter(r => !excludedCategories.has(r.category));
    
    if (availableRestaurants.length === 0) {
        return null;
    }
    
    const randomIndex = Math.floor(Math.random() * availableRestaurants.length);
    return availableRestaurants[randomIndex];
}

function getRandomFromSelected() {
    if (selectedRestaurants.size === 0) return null;
    
    const selectedArray = Array.from(selectedRestaurants);
    const randomIndex = Math.floor(Math.random() * selectedArray.length);
    const selectedId = selectedArray[randomIndex];
    
    return restaurants.find(r => r.id === selectedId);
}

function displayResult(restaurant, containerId) {
    const resultBox = document.getElementById(containerId);
    
    if (!restaurant) {
        resultBox.innerHTML = '<p>선택 가능한 식당이 없습니다. 필터를 조정해주세요.</p>';
    } else {
        resultBox.innerHTML = `
            <h3>🎉 오늘의 추천: ${restaurant.name}</h3>
            <p><strong>종류:</strong> ${restaurant.category}</p>
            <p><strong>평점:</strong> ⭐ ${restaurant.rating} (리뷰 ${restaurant.reviews}개)</p>
            <p><strong>설명:</strong> ${restaurant.description}</p>
        `;
    }
    
    resultBox.classList.add('show');
}

function setupEventListeners() {
    document.getElementById('randomBtn').addEventListener('click', () => {
        const restaurant = getRandomRestaurant();
        displayResult(restaurant, 'randomResult');
    });
    
    document.getElementById('randomFromSelected').addEventListener('click', () => {
        const restaurant = getRandomFromSelected();
        displayResult(restaurant, 'selectedResult');
    });
}

document.addEventListener('DOMContentLoaded', init);