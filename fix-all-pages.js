// Tüm HTML dosyalarını düzeltmek için script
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
            
            // Aşağıdaki sorunları düzelt:
            
            // 1. Ekstra logoları temizle
            updatedContent = updatedContent.replace(/<div class="logo">[\s\S]*?<\/div>\s*<header>\s*<\/header>/g, '');
            updatedContent = updatedContent.replace(/<div class="logo">[\s\S]*?<\/div>/g, '');
            
            // 2. Boş header etiketlerini kaldır
            updatedContent = updatedContent.replace(/<header>\s*<\/header>/g, '');
            
            // 3. Ana stil dosyasını ve font awesome'ı ekle (eğer yoksa)
            if (!updatedContent.includes('<link rel="stylesheet" href="../styles.css">')) {
                updatedContent = updatedContent.replace('</head>', '    <link rel="stylesheet" href="../styles.css">\n    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">\n</head>');
            }
            
            // 4. components.js'i ekle (eğer yoksa)
            if (!updatedContent.includes('<script src="../components.js">')) {
                updatedContent = updatedContent.replace('</head>', '    <script src="../components.js"></script>\n</head>');
            }
            
            // 5. Navbar ve footer container'ları ekle (eğer yoksa)
            if (!updatedContent.includes('<div id="navbar-container">')) {
                updatedContent = updatedContent.replace('<body>', '<body>\n    <div id="navbar-container"></div>\n');
            }
            
            if (!updatedContent.includes('<div id="footer-container">')) {
                updatedContent = updatedContent.replace('</body>', '    <div id="footer-container"></div>\n\n    <script>\n        document.addEventListener("DOMContentLoaded", function() {\n            loadNavbar();\n            loadFooter();\n        });\n    </script>\n</body>');
            }
            
            // 6. Stil etiketlerini head içine taşı
            const styleTagRegex = /<style>([\s\S]*?)<\/style>/g;
            let match;
            let stylesContent = '';
            
            while ((match = styleTagRegex.exec(updatedContent)) !== null) {
                stylesContent += match[1] + '\n';
            }
            
            // Stil etiketlerini orijinal yerlerinden kaldır
            updatedContent = updatedContent.replace(styleTagRegex, '');
            
            // Tüm stilleri head içine yerleştir (eğer stil içeriği varsa)
            if (stylesContent) {
                updatedContent = updatedContent.replace('</head>', `    <style>\n${stylesContent}    </style>\n</head>`);
            }
            
            // 7. Şirketler Hukuku sayfasındaki stil yapısını uygula
            const basicStyles = `
    <style>
        body {
            font-family: Arial, sans-serif;
            margin: 0;
            padding: 0;
            background-color: #f5f5f5;
        }

        .area-detail-container {
            max-width: 1200px;
            margin: 40px auto;
            padding: 0 20px;
        }

        .area-detail-header {
            text-align: center;
            margin-bottom: 40px;
        }

        .area-detail-header h1 {
            color: #1a365d;
            font-size: 2.5em;
            margin-bottom: 15px;
        }

        .area-detail-header p {
            color: #4a5568;
            font-size: 1.2em;
        }

        .area-section {
            background: white;
            border-radius: 10px;
            padding: 30px;
            margin-bottom: 30px;
            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }

        .area-section h2 {
            color: #2d3748;
            margin-bottom: 20px;
        }

        .services-list ul {
            list-style: none;
            padding: 0;
            margin: 0;
        }

        .services-list li {
            padding: 10px 0;
            border-bottom: 1px solid #e2e8f0;
        }

        .services-list li:last-child {
            border-bottom: none;
        }

        .expertise-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 20px;
        }

        .expertise-item {
            padding: 20px;
            background: #f8fafc;
            border-radius: 8px;
        }

        .expertise-item h3 {
            color: #2d3748;
            margin-bottom: 10px;
        }

        .expertise-item p {
            color: #4a5568;
            margin: 0;
        }

        .why-us ul {
            list-style: none;
            padding: 0;
        }

        .why-us li {
            padding: 10px 0;
            color: #4a5568;
        }

        .contact-info {
            text-align: center;
        }

        .contact-button {
            display: inline-block;
            padding: 15px 30px;
            background-color: #4299e1;
            color: white;
            text-decoration: none;
            border-radius: 5px;
            transition: background-color 0.3s ease;
        }

        .contact-button:hover {
            background-color: #3182ce;
        }
    </style>`;
            
            // Head kapanışından önce temel stilleri ekle (eğer yoksa)
            if (!updatedContent.includes('.area-detail-container')) {
                updatedContent = updatedContent.replace('</head>', `${basicStyles}\n</head>`);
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