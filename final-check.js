// Final kontrol scripti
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
            
            // Sorunları kontrol et
            const hasNavStyles = data.includes('nav {') || data.includes('.nav-links');
            const hasExtraLogo = data.includes('<div class="logo">AKC HUKUK</div>');
            const hasEmptyHeader = data.includes('<header></header>');
            
            // Sonuçları raporla
            if (hasNavStyles || hasExtraLogo || hasEmptyHeader) {
                console.log(`${file} - Hala sorunlar var:`);
                if (hasNavStyles) console.log('  - Nav stilleri var');
                if (hasExtraLogo) console.log('  - Fazladan logo var');
                if (hasEmptyHeader) console.log('  - Boş header etiketi var');
                
                // Sorunları düzelt
                let updatedContent = data;
                
                // Nav stillerini kaldır
                if (hasNavStyles) {
                    updatedContent = updatedContent.replace(/nav\s*{[\s\S]*?}/g, '');
                    updatedContent = updatedContent.replace(/\.nav-links[\s\S]*?}/g, '');
                }
                
                // Fazladan logoyu kaldır
                if (hasExtraLogo) {
                    updatedContent = updatedContent.replace(/<div class="logo">AKC HUKUK<\/div>/g, '');
                }
                
                // Boş header etiketini kaldır
                if (hasEmptyHeader) {
                    updatedContent = updatedContent.replace(/<header><\/header>/g, '');
                }
                
                // Dosyayı güncelle
                fs.writeFile(filePath, updatedContent, 'utf8', (err) => {
                    if (err) {
                        console.error(`${file} güncellenemedi:`, err);
                        return;
                    }
                    console.log(`  - Düzeltildi`);
                });
            }
        });
    });
}); 