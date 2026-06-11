const practiceAreas = [
    {
        letter: 'A',
        areas: [
            {
                title: 'Adli Bilişim ve Dijital Kriminalistik Hukuku',
                description: 'Dijital delillerin toplanması, analizi ve mahkemede kullanılması konularında hukuki danışmanlık.'
            },
            {
                title: 'Aile Hukuku',
                description: 'Evlilik, boşanma, velayet ve nafaka gibi aile hukukuna ilişkin konularda hukuki destek.'
            },
            {
                title: 'Arabuluculuk ve Alternatif Uyuşmazlık Çözümü',
                description: 'Uyuşmazlıkların mahkeme dışı çözüm yollarıyla sonuçlandırılması konusunda destek.'
            },
            {
                title: 'Askeri Hukuk',
                description: 'Askeri personel ve kurumlarla ilgili hukuki süreçlerde danışmanlık.'
            },
            {
                title: 'Avrupa Birliği Hukuku',
                description: 'AB mevzuatı ve uyum süreçleri konusunda hukuki danışmanlık.'
            }
        ]
    },
    {
        letter: 'B',
        areas: [
            {
                title: 'Bankacılık ve Finans Hukuku',
                description: 'Bankacılık işlemleri ve finansal hizmetlerle ilgili hukuki danışmanlık.'
            },
            {
                title: 'Bilişim ve İnternet Hukuku',
                description: 'İnternet teknolojileri ve bilişim sistemlerine ilişkin hukuki danışmanlık.'
            },
            {
                title: 'Borçlar Hukuku',
                description: 'Borç ilişkileri ve sözleşmelerle ilgili hukuki danışmanlık.'
            }
        ]
    },
    {
        letter: 'C',
        areas: [
            {
                title: 'Ceza Hukuku',
                description: 'Suç ve ceza davalarında hukuki savunma ve danışmanlık hizmetleri.'
            }
        ]
    },
    {
        letter: 'Ç',
        areas: [
            {
                title: 'Çevre Hukuku',
                description: 'Çevresel düzenlemeler ve uyuşmazlıklar konusunda hukuki danışmanlık.'
            }
        ]
    },
    {
        letter: 'D',
        areas: [
            {
                title: 'Deniz Hukuku',
                description: 'Deniz ticareti ve denizcilik faaliyetlerine ilişkin hukuki danışmanlık.'
            },
            {
                title: 'Deniz ve Havacılık Hukuku',
                description: 'Denizcilik ve havacılık sektörüne özel hukuki danışmanlık.'
            }
        ]
    },
    {
        letter: 'F',
        areas: [
            {
                title: 'Fikri ve Sınai Mülkiyet Hukuku',
                description: 'Patent, marka ve telif hakları konusunda hukuki danışmanlık.'
            }
        ]
    },
    {
        letter: 'G',
        areas: [
            {
                title: 'Gayrimenkul ve Emlak Hukuku',
                description: 'Gayrimenkul alım-satım ve kiralama işlemlerinde hukuki danışmanlık.'
            }
        ]
    },
    {
        letter: 'İ',
        areas: [
            {
                title: 'İcra ve İflas Hukuku',
                description: 'Borçların tahsili ve iflas süreçlerinde hukuki danışmanlık.'
            },
            {
                title: 'İdare Hukuku',
                description: 'Kamu kurumlarıyla ilgili hukuki işlemlerde danışmanlık.'
            },
            {
                title: 'İmar Hukuku',
                description: 'İmar planları ve yapı ruhsatları konusunda hukuki danışmanlık.'
            },
            {
                title: 'İnsan Hakları Hukuku',
                description: 'Temel hak ve özgürlükler konusunda hukuki danışmanlık.'
            },
            {
                title: 'İş Hukuku',
                description: 'İşçi-işveren ilişkileri ve çalışma hayatına ilişkin hukuki danışmanlık.'
            }
        ]
    },
    {
        letter: 'K',
        areas: [
            {
                title: 'Kentsel Dönüşüm Hukuku',
                description: 'Kentsel dönüşüm projeleri ve uygulamalarında hukuki danışmanlık.'
            }
        ]
    },
    {
        letter: 'M',
        areas: [
            {
                title: 'Miras Hukuku',
                description: 'Miras paylaşımı ve veraset işlemlerinde hukuki danışmanlık.'
            }
        ]
    },
    {
        letter: 'S',
        areas: [
            {
                title: 'Sağlık ve Tıp Hukuku',
                description: 'Sağlık hizmetleri ve tıbbi uygulamalar konusunda hukuki danışmanlık.'
            },
            {
                title: 'Sigorta Hukuku',
                description: 'Sigorta poliçeleri ve tazminat talepleri konusunda hukuki danışmanlık.'
            },
            {
                title: 'Spor Hukuku',
                description: 'Spor federasyonları ve sporcu hakları konusunda hukuki danışmanlık.'
            },
            {
                title: 'Sözleşmeler Hukuku',
                description: 'Her türlü sözleşme hazırlama ve danışmanlık hizmetleri.'
            }
        ]
    },
    {
        letter: 'Ş',
        areas: [
            {
                title: 'Şirket Birleşme ve Devralmalar Hukuku',
                description: 'Şirket birleşmeleri ve satın alma işlemlerinde hukuki danışmanlık.'
            },
            {
                title: 'Şirketler Hukuku',
                description: 'Şirket kuruluşu ve yönetimi konusunda hukuki danışmanlık.'
            }
        ]
    },
    {
        letter: 'T',
        areas: [
            {
                title: 'Tahkim ve Uluslararası Uyuşmazlık Çözümü',
                description: 'Uluslararası ticari uyuşmazlıkların çözümünde hukuki danışmanlık.'
            },
            {
                title: 'Ticaret Hukuku',
                description: 'Ticari işlemler ve şirketler hukuku konusunda danışmanlık.'
            },
            {
                title: 'Tüketici Hukuku',
                description: 'Tüketici hakları ve uyuşmazlıkları konusunda hukuki danışmanlık.'
            }
        ]
    },
    {
        letter: 'U',
        areas: [
            {
                title: 'Uluslararası Ticaret Hukuku',
                description: 'Uluslararası ticaret ve yatırım hukuku konusunda danışmanlık.'
            }
        ]
    },
    {
        letter: 'V',
        areas: [
            {
                title: 'Vergi Hukuku',
                description: 'Vergi uyuşmazlıkları ve vergi planlaması konusunda danışmanlık.'
            }
        ]
    },
    {
        letter: 'Y',
        areas: [
            {
                title: 'Yabancılar Hukuku',
                description: 'Vatandaşlık ve oturma izni işlemlerinde hukuki danışmanlık.'
            }
        ]
    }
];