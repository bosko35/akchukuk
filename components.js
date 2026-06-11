// Ortak bileşenleri yönetmek için yardımcı fonksiyonlar

// Navbar bileşenini tüm sayfalara ekleyen fonksiyon
function loadNavbar() {
    // Sayfanın URL'sindeki yol seviyesini kontrol et
    const isSubDirectory = window.location.pathname.includes('/areas/');
    
    // CSS stillerini oluştur
    const navbarStyles = `
    <style>
        #navbar-container {
            position: sticky;
            top: 0;
            z-index: 1000;
            background-color: white;
            width: 100%;
            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
            padding-left: 0;
        }
        
        #navbar-container nav {
            background-color: white;
            padding: 15px 0;
        }

        #navbar-container .navbar-content {
            display: flex;
            justify-content: flex-start;
            align-items: center;
            max-width: 1200px;
            margin: 0;
            padding: 0 0 0 10px;
        }

        #navbar-container .logo {
            font-family: 'Playfair Display', serif;
            font-weight: 800;
            font-size: 22px;
            color: #1a365d;
            text-decoration: none;
            letter-spacing: 1.5px;
            margin-right: 40px;
            writing-mode: horizontal-tb;
            transform: none !important;
            text-orientation: mixed;
            transition: none;
        }

        #navbar-container .logo:hover {
            transform: none !important;
        }

        #navbar-container .logo:after {
            display: none;
        }

        #navbar-container .nav-links {
            display: flex;
            justify-content: center;
            gap: 30px;
            padding: 0;
        }

        #navbar-container .nav-links a {
            color: #2d3748;
            text-decoration: none;
            font-weight: 500;
            padding: 5px 10px;
            border-radius: 5px;
            transition: background-color 0.2s ease;
        }

        #navbar-container .nav-links a:hover {
            background-color: #f7fafc;
            color: #4299e1;
        }
        
        /* Sayfa içeriği için padding ekle */
        body {
            padding-top: 0px; /* Navbar'ın yüksekliğine bağlı olarak ayarlanabilir */
        }
        
        /* Responsive düzenlemeler */
        @media (max-width: 992px) {
            #navbar-container .navbar-content {
                justify-content: space-between;
            }
            
            #navbar-container .logo {
                margin-right: 20px;
            }
            
            #navbar-container .nav-links {
                gap: 20px;
            }
        }

        @media (max-width: 768px) {
            #navbar-container .navbar-content {
                justify-content: center;
                flex-wrap: wrap;
                padding: 10px 20px;
            }
            
            #navbar-container .logo {
                margin-right: 0;
                margin-bottom: 12px;
                font-size: 20px;
            }
            
            #navbar-container .nav-links {
                gap: 15px;
                flex-wrap: wrap;
                justify-content: center;
                width: 100%;
            }
            
            #navbar-container .nav-links a {
                font-size: 14px;
                padding: 4px 8px;
            }
        }
    </style>
    `;
    
    // Alt dizinde ise farklı bağlantı yolları kullan
    if (isSubDirectory) {
        const navbarHTML = `
        ${navbarStyles}
        <nav style="padding: 15px 0 15px 0;">
            <div class="navbar-content" style="margin: 0; padding: 0; max-width: 100%;">
                <div style="padding: 0 30px 0 0; margin: 0;">
                    <a href="../index.html" style="font-family:'Playfair Display',serif; font-weight:800; font-size:22px; color:#1a365d; text-decoration:none; letter-spacing:1.5px; margin: 0; padding: 0;">AKC HUKUK</a>
                </div>
                <div class="nav-links">
                    <a href="../index.html">AnaSayfa</a>
                    <a href="../about.html">Hakkımızda</a>
                    <a href="../team.html">Ekibimiz</a>
                    <a href="../practice-areas.html">Faaliyet Alanları</a>
                    <a href="../contact.html">İletişim</a>
                </div>
            </div>
        </nav>
        `;
        
        // Navbar için hedef elementi oluştur ve içeriği doldur
        const navbarContainer = document.getElementById('navbar-container');
        if (navbarContainer) {
            navbarContainer.innerHTML = navbarHTML;
        }
    } else {
        // Ana dizindeki sayfalar için normal yollar
        const navbarHTML = `
        ${navbarStyles}
        <nav style="padding: 15px 0 15px 0;">
            <div class="navbar-content" style="margin: 0; padding: 0; max-width: 100%;">
                <div style="padding: 0 30px 0 0; margin: 0;">
                    <a href="index.html" style="font-family:'Playfair Display',serif; font-weight:800; font-size:22px; color:#1a365d; text-decoration:none; letter-spacing:1.5px; margin: 0; padding: 0;">AKC HUKUK</a>
                </div>
                <div class="nav-links">
                    <a href="index.html">AnaSayfa</a>
                    <a href="about.html">Hakkımızda</a>
                    <a href="team.html">Ekibimiz</a>
                    <a href="practice-areas.html">Faaliyet Alanları</a>
                    <a href="contact.html">İletişim</a>
                </div>
            </div>
        </nav>
        `;
        
        // Navbar için hedef elementi oluştur ve içeriği doldur
        const navbarContainer = document.getElementById('navbar-container');
        if (navbarContainer) {
            navbarContainer.innerHTML = navbarHTML;
        }
    }
}

// Footer bileşenini tüm sayfalara ekleyen fonksiyon
function loadFooter() {
    // CSS stillerini oluştur
    const footerStyles = `
    <style>
        #footer-container footer {
            background-color: #1a365d;
            color: white;
            padding: 40px 0 20px;
            margin-top: 50px;
        }
        
        #footer-container .footer-content {
            max-width: 1200px;
            margin: 0 auto;
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 30px;
            padding: 0 20px;
        }
        
        #footer-container .footer-logo {
            font-size: 24px;
            font-weight: bold;
            margin-bottom: 15px;
            font-family: 'Playfair Display', serif;
            letter-spacing: 1.5px;
            background: linear-gradient(135deg, #4299e1, #a0aec0);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
            text-fill-color: transparent;
            display: flex;
            align-items: center;
        }
        
        #footer-container .footer-logo::before {
            content: "⚖️";
            font-size: 18px;
            margin-right: 5px;
            -webkit-text-fill-color: initial;
            text-fill-color: initial;
        }
        
        #footer-container .footer-links {
            display: flex;
            flex-direction: column;
            gap: 10px;
        }
        
        #footer-container .footer-links a {
            color: #e2e8f0;
            text-decoration: none;
            transition: color 0.3s ease;
        }
        
        #footer-container .footer-links a:hover {
            color: white;
        }
        
        #footer-container .footer-contact p {
            margin: 5px 0;
            color: #e2e8f0;
        }
        
        #footer-container .footer-social {
            display: flex;
            gap: 15px;
        }
        
        #footer-container .footer-social a {
            color: #e2e8f0;
            font-size: 20px;
            transition: color 0.3s ease;
        }
        
        #footer-container .footer-social a:hover {
            color: white;
        }
        
        #footer-container .footer-bottom {
            text-align: center;
            padding-top: 20px;
            margin-top: 20px;
            border-top: 1px solid rgba(255, 255, 255, 0.1);
            color: #a0aec0;
            font-size: 14px;
        }
    </style>
    `;

    // Footer için HTML oluştur
    const footerHTML = `
    ${footerStyles}
    <footer>
        <div class="footer-content">
            <div>
                <div class="footer-logo">AKC HUKUK</div>
                <p>Hukuki çözüm ortağınız</p>
            </div>
            <div>
                <div class="footer-links">
                    <a href="${window.location.pathname.includes('/areas/') ? '../index.html' : 'index.html'}">AnaSayfa</a>
                    <a href="${window.location.pathname.includes('/areas/') ? '../about.html' : 'about.html'}">Hakkımızda</a>
                    <a href="${window.location.pathname.includes('/areas/') ? '../practice-areas.html' : 'practice-areas.html'}">Faaliyet Alanları</a>
                    <a href="${window.location.pathname.includes('/areas/') ? '../team.html' : 'team.html'}">Ekibimiz</a>
                    <a href="${window.location.pathname.includes('/areas/') ? '../contact.html' : 'contact.html'}">İletişim</a>
                </div>
            </div>
            <div class="footer-contact">
                <p>İletişim: info@akchukuk.com</p>
                <p>Telefon: +90 555 123 4567</p>
                <p>Adres: Ataşehir, İstanbul</p>
            </div>
            <div>
                <div class="footer-social">
                    <a href="#"><i class="fab fa-facebook"></i></a>
                    <a href="#"><i class="fab fa-twitter"></i></a>
                    <a href="#"><i class="fab fa-linkedin"></i></a>
                    <a href="#"><i class="fab fa-instagram"></i></a>
                </div>
            </div>
        </div>
        <div class="footer-bottom">
            <p>&copy; 2024 AKC Hukuk. Tüm hakları saklıdır.</p>
        </div>
    </footer>
    `;
    
    // Footer için hedef elementi oluştur ve içeriği doldur
    const footerContainer = document.getElementById('footer-container');
    if (footerContainer) {
        footerContainer.innerHTML = footerHTML;
    }
}

// Sayfa yüklendiğinde ortak bileşenleri yükle
document.addEventListener('DOMContentLoaded', function() {
    loadNavbar();
    loadFooter();
}); 