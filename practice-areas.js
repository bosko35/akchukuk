document.addEventListener('DOMContentLoaded', function() {
    let currentPage = 1;
    const itemsPerPage = 15;
    let currentLetter = 'A';

    // Alfabetik indeksi oluştur
    function createAlphabetIndex() {
        const letters = practiceAreas.map(item => item.letter);
        const indexContainer = document.querySelector('.alphabet-index ul');
        
        letters.forEach(letter => {
            const li = document.createElement('li');
            li.textContent = letter;
            li.onclick = () => filterByLetter(letter);
            indexContainer.appendChild(li);
        });
    }

    // Harfe göre filtrele
    function filterByLetter(letter) {
        currentLetter = letter;
        currentPage = 1;
        displayAreas();
        updatePagination();
        updateActiveLetterStyle(letter);
    }

    // Alanları görüntüle
    function displayAreas() {
        const areasGrid = document.querySelector('.areas-grid');
        areasGrid.innerHTML = '';

        const letterData = practiceAreas.find(item => item.letter === currentLetter);
        if (!letterData) return;

        const start = (currentPage - 1) * itemsPerPage;
        const end = start + itemsPerPage;
        const pageAreas = letterData.areas.slice(start, end);

        pageAreas.forEach(area => {
            const card = createAreaCard(area);
            areasGrid.appendChild(card);
        });
    }

    // Sayfalamayı güncelle
    function updatePagination() {
        const letterData = practiceAreas.find(item => item.letter === currentLetter);
        if (!letterData) return;

        const totalPages = Math.ceil(letterData.areas.length / itemsPerPage);
        const paginationContainer = document.querySelector('.page-numbers');
        paginationContainer.innerHTML = '';

        for (let i = 1; i <= totalPages; i++) {
            const span = document.createElement('span');
            span.textContent = i;
            if (i === currentPage) span.classList.add('active');
            span.onclick = () => {
                currentPage = i;
                displayAreas();
                updatePagination();
            };
            paginationContainer.appendChild(span);
        }
    }

    // Aktif harfin stilini güncelle
    function updateActiveLetterStyle(letter) {
        document.querySelectorAll('.alphabet-index li').forEach(li => {
            li.classList.remove('active');
            if (li.textContent === letter) li.classList.add('active');
        });
    }

    // Sayfa geçişleri için event listener'lar
    document.querySelector('.prev-page').addEventListener('click', () => {
        if (currentPage > 1) {
            currentPage--;
            displayAreas();
            updatePagination();
        }
    });

    document.querySelector('.next-page').addEventListener('click', () => {
        const letterData = practiceAreas.find(item => item.letter === currentLetter);
        const totalPages = Math.ceil(letterData.areas.length / itemsPerPage);
        if (currentPage < totalPages) {
            currentPage++;
            displayAreas();
            updatePagination();
        }
    });

    // Arama fonksiyonu
    function searchAreas(searchTerm) {
        const allAreas = [];
        practiceAreas.forEach(letterGroup => {
            letterGroup.areas.forEach(area => {
                if (area.title.toLowerCase().includes(searchTerm.toLowerCase())) {
                    allAreas.push(area);
                }
            });
        });
        
        // Arama sonuçlarını göster
        const areasGrid = document.querySelector('.areas-grid');
        areasGrid.innerHTML = '';
        
        allAreas.forEach(area => {
            const card = createAreaCard(area);
            areasGrid.appendChild(card);
        });

        // Sayfalama güncelleme
        updatePagination();
    }

    // Arama butonu event listener
    const searchButton = document.querySelector('.area-search-button');
    const searchInput = document.querySelector('.area-search-input');

    searchButton.addEventListener('click', () => {
        searchAreas(searchInput.value);
    });

    // Enter tuşu ile arama
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            searchAreas(searchInput.value);
        }
    });

    // Kart oluşturma fonksiyonunu güncelleyelim
    function createAreaCard(area) {
        const card = document.createElement('div');
        card.className = 'area-card';
        
        // URL-friendly bir isim oluştur (örn: "İş Hukuku" -> "is-hukuku")
        const urlFriendlyName = area.title
            .toLowerCase()
            .replace(/\s+/g, '-')
            .replace(/[ğ]/g, 'g')
            .replace(/[ü]/g, 'u')
            .replace(/[ş]/g, 's')
            .replace(/[ı]/g, 'i')
            .replace(/[ö]/g, 'o')
            .replace(/[ç]/g, 'c')
            .replace(/[^a-z0-9-]/g, '');

        card.innerHTML = `
            <h3>${area.title}</h3>
            <p>${area.description}</p>
            <div class="service-overlay">
                <h4>${area.title}</h4>
                <a href="areas/${urlFriendlyName}.html" class="area-link">DAHA FAZLA BİLGİ <span class="arrow">→</span></a>
            </div>
        `;
        
        return card;
    }

    // Başlangıç
    createAlphabetIndex();
    filterByLetter('A');
}); 