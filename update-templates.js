// HTML dosyalarını toplu olarak güncellemek için script
const fs = require('fs');
const path = require('path');

// Areas dizini
const areasDir = path.join(__dirname, 'areas');

// Dizindeki tüm HTML dosyalarını oku
fs.readdir(areasDir, (err, files) => {
    if (err) {
        console.error('Dosyalar okunamadı:', err);
        return;
    }

    // Sadece HTML dosyalarını filtrele
    const htmlFiles = files.filter(file => file.endsWith('.html'));
    
    // Her HTML dosyası için
    htmlFiles.forEach(file => {
        const filePath = path.join(areasDir, file);
        
        // Dosya içeriğini oku
        fs.readFile(filePath, 'utf8', (err, data) => {
            if (err) {
                console.error(`${file} okunamadı:`, err);
                return;
            }
            
            // Güncellenmiş içerik oluştur
            let updatedContent = data;
            
            // Head bölümüne components.js ekle (eğer yoksa)
            if (!updatedContent.includes('<script src="../components.js"></script>')) {
                updatedContent = updatedContent.replace('</head>', '    <script src="../components.js"></script>\n</head>');
            }
            
            // Navbar div'i ve footer div'i ekle (eğer yoksa)
            if (!updatedContent.includes('<div id="navbar-container"></div>')) {
                updatedContent = updatedContent.replace('<body>', '<body>\n    <div id="navbar-container"></div>');
            }
            
            // Footer div'i ekle (eğer yoksa)
            if (!updatedContent.includes('<div id="footer-container"></div>')) {
                updatedContent = updatedContent.replace('</body>', '    <div id="footer-container"></div>\n    \n    <script>\n        document.addEventListener(\'DOMContentLoaded\', function() {\n            // Bileşenleri yükle\n            loadNavbar();\n            loadFooter();\n        });\n    </script>\n</body>');
            }
            
            // Eski navbar varsa kaldır
            updatedContent = updatedContent.replace(/<nav>[\s\S]*?<\/nav>/m, '');
            
            // CSS dosyası ekle (eğer yoksa)
            if (!updatedContent.includes('<link rel="stylesheet" href="../styles.css">')) {
                updatedContent = updatedContent.replace('<title>', '<link rel="stylesheet" href="../styles.css">\n    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">\n    <title>');
            }
            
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
}); 