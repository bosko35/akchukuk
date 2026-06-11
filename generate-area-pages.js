const fs = require('fs');
const path = require('path');

// HTML şablonu
const createHtmlTemplate = (area) => `
<!DOCTYPE html>
<html lang="tr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${area.title} - AKC Hukuk</title>
    <link rel="stylesheet" href="../styles.css">
</head>
<body>
    <div class="logo">AKC HUKUK</div>

    <header>
        <nav>
            <div class="nav-links">
                <a href="../index.html">AnaSayfa</a>
                <a href="#">Hakkımızda</a>
                <a href="#">Ekibimiz</a>
                <a href="../practice-areas.html">Faaliyet Alanları</a>
                <a href="#">İletişim</a>
            </div>
        </nav>
    </header>

    <div class="area-detail-container">
        <div class="area-detail-header">
            <h1>${area.title}</h1>
            <p>${area.description}</p>
        </div>

        <div class="area-detail-content">
            <!-- İçerik buraya gelecek -->
            <div class="area-section">
                <h2>Hizmetlerimiz</h2>
                <div class="services-list">
                    <!-- Hizmetler buraya eklenecek -->
                </div>
            </div>

            <div class="area-section">
                <h2>Neden Biz?</h2>
                <div class="why-us">
                    <!-- Neden biz içeriği buraya eklenecek -->
                </div>
            </div>

            <div class="area-section">
                <h2>İletişime Geçin</h2>
                <div class="contact-info">
                    <p>Bu alanda hukuki destek almak için bizimle iletişime geçin:</p>
                    <a href="#" class="contact-button">İLETİŞİME GEÇ</a>
                </div>
            </div>
        </div>
    </div>
</body>
</html>
`;

// CSS eklemeleri
const addStyles = () => {
    const styles = `
/* Detay sayfası stilleri */
.area-detail-container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 40px 20px;
}

.area-detail-header {
    text-align: center;
    margin-bottom: 60px;
    padding: 40px 0;
    background: #f9f9f9;
    border-radius: 10px;
}

.area-detail-header h1 {
    color: #002B3D;
    font-size: 2.5rem;
    margin-bottom: 20px;
}

.area-section {
    margin-bottom: 60px;
}

.area-section h2 {
    color: #006241;
    font-size: 1.8rem;
    margin-bottom: 30px;
}

.contact-button {
    display: inline-block;
    background: #006241;
    color: white;
    padding: 15px 30px;
    border-radius: 5px;
    text-decoration: none;
    margin-top: 20px;
    transition: all 0.3s ease;
}

.contact-button:hover {
    background: #004d33;
    transform: translateY(-2px);
}
    `;

    // Mevcut CSS dosyasına stilleri ekle
    fs.appendFileSync('styles.css', styles);
};

// Sayfaları oluştur
const generatePages = () => {
    // areas klasörünü oluştur
    if (!fs.existsSync('areas')) {
        fs.mkdirSync('areas');
    }

    // Her alan için sayfa oluştur
    practiceAreas.forEach(letterGroup => {
        letterGroup.areas.forEach(area => {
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

            const filePath = path.join('areas', `${urlFriendlyName}.html`);
            fs.writeFileSync(filePath, createHtmlTemplate(area));
        });
    });
};

// Stilleri ekle ve sayfaları oluştur
addStyles();
generatePages(); 