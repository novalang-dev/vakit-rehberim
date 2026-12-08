const Icerikler = {
  // VAKİTLERE ÖZEL AYET, HADİS VE DUALAR
  vakitIcerikleri: {
    imsak: {
      ayet: { metin: "Şüphesiz namaz, müminler üzerine belirli vakitlerde farz kılınmıştır.", kaynak: "Nisâ Suresi, 103. Ayet" },
      hadis: { metin: "Ameller niyetlere göredir. Herkese ancak niyet ettiği şey vardır.", kaynak: "Buhârî, Müslim" },
      dua: { baslik: "İmsak Duası (Oruç Niyeti)", metin: "Niyet ettim Allah rızası için yarınki orucu tutmaya.", anlam: "Allah'ım, bu mübarek vakitte niyetimizi kabul eyle." }
    },
    gunes: {
      ayet: { metin: "Güneş ve ay bir hesaba göre hareket etmektedir.", kaynak: "Rahmân Suresi, 5. Ayet" },
      hadis: { metin: "Sabah namazını kılan, Allah'ın himayesindedir.", kaynak: "Tirmizî" },
      dua: { baslik: "Sabah Uyanınca", metin: "Elhamdülillâhillezî ahyânâ ba'de mâ emâtenâ ve ileyhin-nüşûr.", anlam: "Bizi öldürdükten sonra dirilten Allah'a hamdolsun. Dönüş de ancak O'nadır." }
    },
    ogle: {
      ayet: { metin: "Beni anın ki ben de sizi anayım. Bana şükredin, sakın nankörlük etmeyin.", kaynak: "Bakara Suresi, 152. Ayet" },
      hadis: { metin: "Kolaylaştırınız, zorlaştırmayınız; müjdeleyiniz, nefret ettirmeyiniz.", kaynak: "Buhârî, Müslim" },
      dua: { baslik: "Yemekten Sonra", metin: "Elhamdülillâhillezî et'amenâ ve sekânâ ve cealenâ müslimîn.", anlam: "Bizi yediren, içiren ve Müslümanlardan kılan Allah'a hamdolsun." }
    },
    ikindi: {
      ayet: { metin: "Kim Allah'a tevekkül ederse, O ona yeter.", kaynak: "Talâk Suresi, 3. Ayet" },
      hadis: { metin: "Sizden biriniz kendisi için istediğini kardeşi için de istemedikçe iman etmiş olmaz.", kaynak: "Buhârî, Müslim" },
      dua: { baslik: "Sıkıntı ve Keder Anında", metin: "Lâ ilâhe illallahül-Azîmül-Halîm. Lâ ilâhe illallahü Rabbül-Arşil-Azîm.", anlam: "Azîm ve Halîm olan Allah'tan başka ilah yoktur. Büyük Arş'ın Rabbi olan Allah'tan başka ilah yoktur." }
    },
    aksam: {
      ayet: { metin: "Bilesiniz ki, kalpler ancak Allah'ı anmakla huzur bulur.", kaynak: "Ra'd Suresi, 28. Ayet" },
      hadis: { metin: "Temizlik imanın yarısıdır.", kaynak: "Müslim" },
      dua: { baslik: "Akşam Ezanı Okunurken", metin: "Allahümme Rabbe hâzihid-da'vetit-tâmmeti ves-salâtil-kâimeti, âti Muhammedenil-vesîlete vel-fadîlete, veb'ashü makâmen mahmûdenillezî veadteh.", anlam: "Allah'ım! Bu eksiksiz davetin ve kılınacak namazın Rabbi! Muhammed'e vesileyi ve fazileti ver. O'nu, kendisine vaad ettiğin Makam-ı Mahmud'a ulaştır." }
    },
    yatsi: {
      ayet: { metin: "Gevşemeyin, üzülmeyin; eğer gerçekten iman etmişseniz en üstün olan sizlersiniz.", kaynak: "Âl-i İmrân Suresi, 139. Ayet" },
      hadis: { metin: "Müslüman, dilinden ve elinden diğer Müslümanların emin olduğu kimsedir.", kaynak: "Buhârî" },
      dua: { baslik: "Yatmadan Önce", metin: "Bismikellâhümme emûtü ve ahyâ.", anlam: "Allah'ım! Senin ismini anarak ölür (uyur) ve dirilirim (uyanırım)." }
    }
  },

  // SEKMELER VE ANA EKRAN İÇİN GENEL LİSTELER
  genelAyetler: [
    { metin: "Beni anın ki ben de sizi anayım. Bana şükredin, sakın nankörlük etmeyin.", kaynak: "Bakara Suresi, 152. Ayet" },
    { metin: "Gevşemeyin, üzülmeyin; eğer gerçekten iman etmişseniz en üstün olan sizlersiniz.", kaynak: "Âl-i İmrân Suresi, 139. Ayet" },
    { metin: "Kim Allah'a tevekkül ederse, O ona yeter.", kaynak: "Talâk Suresi, 3. Ayet" },
    { metin: "Bilesiniz ki, kalpler ancak Allah'ı anmakla huzur bulur.", kaynak: "Ra'd Suresi, 28. Ayet" },
    { metin: "Şüphesiz namaz, müminler üzerine belirli vakitlerde farz kılınmıştır.", kaynak: "Nisâ Suresi, 103. Ayet" },
    { metin: "Şüphesiz güçlükle beraber bir kolaylık vardır.", kaynak: "İnşirâh Suresi, 5. Ayet" },
    { metin: "Sabır ve namaz ile Allah'tan yardım isteyin.", kaynak: "Bakara Suresi, 45. Ayet" },
    { metin: "Allah, hiç kimseye gücünün yeteceğinden fazlasını yüklemez.", kaynak: "Bakara Suresi, 286. Ayet" },
    { metin: "Rabbimiz! Bize dünyada da iyilik ver, ahirette de iyilik ver ve bizi ateş azabından koru.", kaynak: "Bakara Suresi, 201. Ayet" },
    { metin: "De ki: Ey kendilerinin aleyhine aşırı giden kullarım! Allah'ın rahmetinden ümidinizi kesmeyin.", kaynak: "Zümer Suresi, 53. Ayet" },
    { metin: "İyilikle kötülük bir olmaz. Sen kötülüğü en güzel bir şekilde önle.", kaynak: "Fussilet Suresi, 34. Ayet" },
    { metin: "Namazı dosdoğru kılın, zekâtı verin ve rükû edenlerle birlikte rükû edin.", kaynak: "Bakara Suresi, 43. Ayet" }
  ],

  genelHadisler: [
    { metin: "Ameller niyetlere göredir. Herkese ancak niyet ettiği şey vardır.", kaynak: "Buhârî, Müslim" },
    { metin: "Müslüman, dilinden ve elinden diğer Müslümanların emin olduğu kimsedir.", kaynak: "Buhârî" },
    { metin: "Sizden biriniz kendisi için istediğini kardeşi için de istemedikçe gerçek anlamda iman etmiş olmaz.", kaynak: "Buhârî, Müslim" },
    { metin: "Kolaylaştırınız, zorlaştırmayınız; müjdeleyiniz, nefret ettirmeyiniz.", kaynak: "Buhârî, Müslim" },
    { metin: "Temizlik imanın yarısıdır.", kaynak: "Müslim" },
    { metin: "İnsanların en hayırlısı, insanlara faydalı olanıdır.", kaynak: "Taberânî" },
    { metin: "Sizin en hayırlınız, Kur'an'ı öğrenen ve öğretendir.", kaynak: "Buhârî" },
    { metin: "Güzel söz sadakadır.", kaynak: "Buhârî, Müslim" },
    { metin: "Bir kimse bir müminin dünya sıkıntılarından birini giderirse, Allah da onun kıyamet günü sıkıntılarından birini giderir.", kaynak: "Müslim" },
    { metin: "Dua ibadetin özüdür.", kaynak: "Tirmizî" },
    { metin: "Kişi sevdiği ile beraberdir.", kaynak: "Buhârî, Müslim" },
    { metin: "Merhamet etmeyene merhamet olunmaz.", kaynak: "Buhârî, Müslim" }
  ],

  genelDualar: [
    { baslik: "Sabah Uyanınca", metin: "Elhamdülillâhillezî ahyânâ ba'de mâ emâtenâ ve ileyhin-nüşûr.", anlam: "Bizi öldürdükten sonra dirilten Allah'a hamdolsun. Dönüş de ancak O'nadır." },
    { baslik: "Yemekten Sonra", metin: "Elhamdülillâhillezî et'amenâ ve sekânâ ve cealenâ müslimîn.", anlam: "Bizi yediren, içiren ve Müslümanlardan kılan Allah'a hamdolsun." },
    { baslik: "Sıkıntı Anında", metin: "Lâ ilâhe illallahül-Azîmül-Halîm. Lâ ilâhe illallahü Rabbül-Arşil-Azîm.", anlam: "Azîm ve Halîm olan Allah'tan başka ilah yoktur. Büyük Arş'ın Rabbi olan Allah'tan başka ilah yoktur." },
    { baslik: "Yolculuğa Çıkarken", metin: "Sübhânellezî sahhara lenâ hâzâ ve mâ künnâ lehû mukrinîn. Ve innâ ilâ Rabbinâ le münkalibûn.", anlam: "Bunu bizim hizmetimize veren Allah'ı tenzih ederiz. Yoksa biz buna güç yetiremezdik. Şüphesiz biz Rabbimize döneceğiz." },
    { baslik: "Evden Çıkarken", metin: "Bismillâhi tevekkeltü alallâhi ve lâ havle ve lâ kuvvete illâ billâh.", anlam: "Allah'ın adıyla çıkarım, Allah'a tevekkül ettim. Güç ve kuvvet ancak Allah'tandır." },
    { baslik: "Eve Girerken", metin: "Allahümme innî es'elüke hayrel-mevleci ve hayrel-mahreci, bismillâhi velecnâ ve bismillâhi harecnâ ve alallâhi Rabbinâ tevekkelnâ.", anlam: "Allah'ım! Senden hayırlı girişler ve hayırlı çıkışlar dilerim. Allah'ın adıyla girdik, Allah'ın adıyla çıktık ve Rabbimiz Allah'a dayandık." },
    { baslik: "İlim ve Zihin Açıklığı İçin", metin: "Rabbi zidnî ilmen ve fehmen ve elhiknî bis-sâlihîn.", anlam: "Rabbim! İlmimi ve anlayışımı artır ve beni salih kullarının arasına kat." },
    { baslik: "Kadir Gecesi ve Kandil Duası", metin: "Allahümme inneke afüvvün kerîmün tuhibbül-afve fa'fü annî.", anlam: "Allah'ım! Sen çok affedicisin, ikram sahibisin, affetmeyi seversin, beni de affet." },
    { baslik: "Anne-Baba İçin Dua", metin: "Rabbenağfirlî ve li-vâlideyye ve lil-mü'minîne yevme yekûmül-hisâb.", anlam: "Rabbimiz! Hesap görülecek günde beni, ana-babamı ve bütün müminleri bağışla." }
  ],

  esmaulHusna: [
    { isim: "Allah", anlam: "Eşi ve benzeri olmayan, tek ilah." },
    { isim: "Er-Rahmân", anlam: "Dünyada bütün mahlûkatına merhamet eden." },
    { isim: "Er-Rahîm", anlam: "Ahirette sadece müminlere merhamet eden." },
    { isim: "El-Melik", anlam: "Mülkün, kâinatın gerçek sahibi." },
    { isim: "El-Kuddûs", anlam: "Her türlü eksiklikten uzak, tertemiz olan." },
    { isim: "Es-Selâm", anlam: "Esenlik veren, kullarını selâmete çıkaran." },
    { isim: "El-Mü'min", anlam: "Güven veren, emin kılan." },
    { isim: "El-Müheymin", anlam: "Her şeyi görüp gözeten, koruyan." },
    { isim: "El-Azîz", anlam: "Mağlup edilmesi mümkün olmayan yüce." },
    { isim: "El-Cebbâr", anlam: "Dilediğini zorla yaptıran, kırılanları onaran." },
    { isim: "El-Mütekebbir", anlam: "Büyüklükte eşi olmayan." },
    { isim: "El-Hâlık", anlam: "Her şeyi yoktan var eden yaratıcı." },
    { isim: "El-Bâri", anlam: "Her şeyi kusursuz ve uyumlu yaratan." },
    { isim: "El-Musavvir", anlam: "Her varlığa en güzel şekli veren." },
    { isim: "El-Gaffâr", anlam: "Günahları tekrar tekrar bağışlayan." },
    { isim: "El-Kahhâr", anlam: "Her şeye galip gelen, mutlak güç sahibi." },
    { isim: "El-Vehhâb", anlam: "Karşılıksız bol bol nimet veren." },
    { isim: "Er-Rezzâk", anlam: "Bütün canlıların rızkını veren." },
    { isim: "El-Fettâh", anlam: "Her türlü zorluğu ve hayır kapılarını açan." },
    { isim: "El-Alîm", anlam: "Gizli ve açık her şeyi hakkıyla bilen." },
    { isim: "Es-Semî", anlam: "Her şeyi en iyi şekilde işiten." },
    { isim: "El-Basîr", anlam: "Her şeyi en iyi şekilde gören." },
    { isim: "El-Latîf", anlam: "Kullarına lütuf ve ikramda bulunan, en ince işleri bilen." },
    { isim: "El-Habîr", anlam: "Her şeyin iç yüzünden haberdar olan." },
    { isim: "El-Halîm", anlam: "Acele etmeyen, yumuşak davranan." },
    { isim: "El-Azîm", anlam: "Büyüklüğüne sınır olmayan." },
    { isim: "El-Gafûr", anlam: "Affı ve mağfireti çok geniş olan." },
    { isim: "Eş-Şekûr", anlam: "Az amele çok sevap veren." },
    { isim: "El-Hafîz", anlam: "Her şeyi koruyup muhafaza eden." },
    { isim: "El-Mucîb", anlam: "Kendisine yalvaranların dualarını kabul eden." },
    { isim: "El-Vedûd", anlam: "Kullarını çok seven ve sevilmeye en layık olan." },
    { isim: "El-Mecîd", anlam: "Şanı yüce ve keremi bol olan." },
    { isim: "Eş-Şâfî", anlam: "Maddi ve manevi her türlü hastalığa şifa veren." }
  ]
};