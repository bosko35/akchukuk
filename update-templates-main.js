// Ana dizindeki HTML dosyalarını toplu olarak güncellemek için script
const fs = require('fs');
const path = require('path');

// Ana dizin
const mainDir = __dirname;

// Sadece ana dizindeki HTML dosyalarını al
const mainHtmlFiles = [
    'index.html',
    'contact.html',
    'practice-areas.html',
    'practice-area-detail.html'
];

// Her HTML dosyası için
mainHtmlFiles.forEach(file => {
    const filePath = path.join(mainDir, file);
    
    // Dosyanın var olup olmadığını kontrol et
    if (!fs.existsSync(filePath)) {
        console.log(`${file} bulunamadı, geçiliyor.`);
        return;
    }
    
    // Dosya içeriğini oku
    fs.readFile(filePath, 'utf8', (err, data) => {
        if (err) {
            console.error(`${file} okunamadı:`, err);
            return;
        }
        
        // Güncellenmiş içerik oluştur
        let updatedContent = data;
        
        // Head bölümüne components.js ekle (eğer yoksa)
        if (!updatedContent.includes('<script src="components.js"></script>')) {
            updatedContent = updatedContent.replace('</head>', '    <script src="components.js"></script>\n</head>');
        }
        
        // Navbar div'i ekle (eğer yoksa)
        if (!updatedContent.includes('<div id="navbar-container"></div>')) {
            updatedContent = updatedContent.replace('<body>', '<body>\n    <div id="navbar-container"></div>\n');
        }
        
        // Footer div'i ekle (eğer yoksa)
        if (!updatedContent.includes('<div id="footer-container"></div>')) {
            updatedContent = updatedContent.replace('</body>', '    <div id="footer-container"></div>\n    \n    <script>\n        document.addEventListener(\'DOMContentLoaded\', function() {\n            // Bileşenleri yükle\n            loadNavbar();\n            loadFooter();\n        });\n    </script>\n</body>');
        }
        
        // Eski navbar varsa kaldır
        updatedContent = updatedContent.replace(/<div class="logo">[\s\S]*?<\/header>/m, '');
        
        // Dosyayı güncelle
        fs.writeFile(filePath, updatedContent, 'utf8', (err) => {
            if (err) {
                console.error(`${file} güncellenemedi:`, err);
                return;
            }
            console.log(`${file} güncellendi`);
        });
    });
}); 