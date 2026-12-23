# AKC Hukuk web sitesi

Statik site, bağımlılık yok.

- `site/`: üretilen dosyalar, depoya eklenmez. Vercel her yayında `node build.mjs` ile yeniden üretir (`vercel.json`).
- `src/`: stil, hareketler, fotoğraflar, yazı tipleri ve `alanlar.json` (15 faaliyet alanı, sitedeki sırayla).
- `build.mjs`: metinler, ekip ve iletişim bilgileri burada. Değişiklikten sonra `node build.mjs` çalıştırın.

Eski sitedeki sayfa adreslerinin hepsi aynen korunmuştur.

İçerik, TBB Reklam Yasağı Yönetmeliği madde 7 gözetilerek düzenlenmiştir. Müvekkil yorumu, dava sayısı, "uzman" ifadesi,
SEO anahtar sözcüğü ve başka siteye yönlendiren bağlantı eklenmemelidir. Son kontrol büronun avukatlarına aittir.

Portrelerin iki seti var: `src/img/*-takim.webp` (Gemini ile üçüne de aynı lacivert takım giydirilmiş, şu an kullanılan) ve `src/img/*-gemini.webp` (kendi kıyafetleri, Gemini ile iyileştirilmiş). Değiştirmek için `build.mjs` içindeki `foto` satırına `'takim'` ya da `'gemini'` yazıp `node build.mjs` çalıştırın.
