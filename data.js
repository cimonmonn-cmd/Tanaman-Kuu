// Data terstruktur dari 48 arsip Kebun Tanaman Kuu (100% Organik)
const GARDEN_DOCS = [
  {
    "id": "poc-2",
    "title": "POC 2: Kulit Pisang, Air Beras, Ragi & Tauge",
    "sourceFile": "POC 2.pdf",
    "category": "pupuk",
    "categoryLabel": "Pupuk & Kompos",
    "icon": "🧪",
    "summary": "Resep fermentasi 10–14 hari dengan ragi instan & tauge. Dosis 2 sdm/L (vegetatif) & 3 sdm/L (generatif).",
    "tags": [
      "poc",
      "kulit pisang",
      "air beras",
      "ragi",
      "tauge",
      "kalium",
      "fosfor",
      "dosis",
      "fermentasi",
      "10-14 hari",
      "vegetatif",
      "generatif"
    ],
    "sections": [
      {
        "heading": "1. Resep & Bahan Utama (Kapasitas 4 Pot)",
        "type": "list",
        "items": [
          "<strong>2 buah kulit pisang:</strong> Dicincang halus (&lt;0,5 cm) untuk memperluas kontak enzimatik. Sumber utama Kalium (K) &amp; Fosfor (P).",
          "<strong>500 ml air cucian beras:</strong> Sumber karbohidrat terlarut, Vitamin B1 (Tiamin), &amp; Nitrogen (N) awal.",
          "<strong>1 sdt gula pasir / gula merah:</strong> Sumber Karbon (C) sebagai energi awal pengaktif ragi.",
          "<strong>1/2 sdt ragi instan:</strong> Starter mikroba (<em>Saccharomyces cerevisiae</em>) pengekstrak hara.",
          "<strong>50 ml air hangat kuku (±37°C):</strong> Pelarut awal optimum tanpa membunuh sel ragi.",
          "<strong>1 genggam tauge:</strong> Dicuci bersih di air mengalir sebelum dimasukkan ke botol.",
          "<strong>Wadah &amp; alat:</strong> Botol plastik 1,5 L (sisakan 50% ruang kosong untuk gas CO₂), gelas aktivasi ragi, saringan halus (mesh &gt; 60) bebas sisa sabun."
        ]
      },
      {
        "heading": "2. Langkah Pembuatan & Fermentasi (10–14 Hari)",
        "type": "steps",
        "items": [
          "<strong>Aktivasi Bio-Starter:</strong> Campurkan 1/2 sdt ragi + 1 sdt gula ke dalam 50 ml air hangat kuku. Aduk rata dan diamkan 10–15 menit hingga muncul buih putih di permukaan.",
          "<strong>Pencampuran Formula:</strong> Masukkan potongan kulit pisang dan 1 genggam tauge bersih ke botol 1,5 L. Tuang 500 ml air cucian beras dan larutan starter ragi, lalu kocok melingkar 30 detik.",
          "<strong>Manajemen Gas &amp; Waktu Fermentasi:</strong> Tutup botol namun sisakan 1/4 putaran longgar. Simpan di tempat teduh suhu kamar (25–28°C) selama <strong>10–14 hari</strong>. <strong>Wajib:</strong> Longgarkan tutup botol selama 3 detik setiap pagi untuk membuang tekanan gas CO₂."
        ]
      },
      {
        "heading": "3. Dosis Aplikasi & Jadwal Pemakaian",
        "type": "table",
        "headers": [
          "Tahap Aplikasi",
          "Konsentrasi POC",
          "Frekuensi",
          "Metode & Sasaran"
        ],
        "rows": [
          [
            "Fase Vegetatif Awal (Minggu 1–4)",
            "2 SDM (30 ml) / 1 L air",
            "14 hari sekali",
            "Siram perimetrik media tanam (10–15 cm dari batang utama). Fokus N &amp; Mg untuk daun/cabang."
          ],
          [
            "Fase Generatif (Muncul Kuncup/Buah)",
            "3 SDM (45 ml) / 1 L air",
            "7–10 hari sekali",
            "Siram pagi hari (06.00–08.00). Fokus K &amp; P cegah rontok bunga &amp; busuk ujung buah."
          ],
          [
            "Ampas Padat Sisa Saringan",
            "100 gram ampas / pot",
            "1 bulan sekali",
            "Dibenamkan ke media tanam sejauh 5 cm atau diolah menjadi kompos padat."
          ]
        ]
      },
      {
        "heading": "4. Kandungan Hara, Penyimpanan & Ciri Rusak",
        "type": "list",
        "items": [
          "<strong>Manfaat spesifik:</strong> Kalium tinggi memperberat buah cabai, meningkatkan pedas (kapsaicin), serta memperbesar mahkota &amp; memperkuat tangkai Zinnia. Kalsium &amp; Mg mencegah busuk ujung buah (<em>Blossom End Rot</em>).",
          "<strong>Masa simpan:</strong> POC murni hasil saringan tahan <strong>3–6 bulan</strong> di botol tertutup tempat teduh. Buka tutup 1 bulan sekali untuk buang gas sisa.",
          "<strong>Ciri POC rusak:</strong> Jika bau berubah dari asam segar (seperti tape) menjadi bau busuk menyengat/bangkai/got, berarti terkontaminasi bakteri pembusuk dan wajib dibuang."
        ]
      }
    ]
  },
  {
    "id": "poc-1",
    "title": "Pupuk Organik Cair 1 (Rebusan Kulit Pisang + Yakult)",
    "sourceFile": "Pupuk Organik Cair 1.txt",
    "category": "pupuk",
    "categoryLabel": "Pupuk & Kompos",
    "icon": "🧴",
    "summary": "Metode kombinasi fermentasi 5–7 hari (air beras + Yakult + cangkang telur) dengan seduhan rebusan kulit pisang, teh & bawang.",
    "tags": [
      "poc 1",
      "yakult",
      "teh celup",
      "rebusan",
      "senin kamis",
      "5-7 hari",
      "air beras",
      "kulit pisang"
    ],
    "sections": [
      {
        "heading": "1. Bahan Utama (Fermentasi 5–7 Hari)",
        "type": "list",
        "items": [
          "Botol air mineral ukuran sedang.",
          "<strong>400 ml</strong> air cucian beras.",
          "<strong>1 sdt</strong> gula pasir (catatan: 1 sdt setara ½ tutup botol air mineral).",
          "<strong>1 botol</strong> Yakult.",
          "<strong>1 sdt</strong> tepung cangkang telur yang sudah disangrai dan halus.",
          "<strong>Proses:</strong> Campur semua bahan utama, fermentasikan selama <strong>5–7 hari</strong>. Setiap pagi dan sore buka tutup botol sebentar untuk membuang gas."
        ]
      },
      {
        "heading": "2. Bahan Tambahan Perebusan",
        "type": "list",
        "items": [
          "<strong>1 liter</strong> air bersih.",
          "<strong>1 lembar</strong> kulit pisang dicacah kecil-kecil.",
          "<strong>1 kantung</strong> teh celup.",
          "<strong>2 siung</strong> bawang putih / bawang merah digeprek.",
          "<strong>Proses:</strong> Rebus 1 L air dengan cacahan kulit pisang hingga mendidih. Matikan kompor, pindahkan ke wadah, seduh 1 kantung teh celup &amp; masukkan bawang geprek. Diamkan semalaman (malam sampai sore berikutnya)."
        ]
      },
      {
        "heading": "3. Cara Pencampuran & Penyiraman",
        "type": "steps",
        "items": [
          "Pada sore hari berikutnya, saring ampas kulit pisang dan bawang dari air rebusan.",
          "Campurkan <strong>2 sendok makan</strong> cairan fermentasi Bahan Utama ke dalam air rebusan tersebut.",
          "Siramkan larutan ke pot (<strong>hanya ke bagian tanahnya saja</strong>, jangan kena daun) rutin <strong>2 kali seminggu</strong> (misalnya Senin &amp; Kamis).",
          "Lengkapi dengan taburan <strong>1 sdt cangkang telur halus</strong> di sekeliling pot setiap 1 bulan sekali."
        ]
      }
    ]
  },
  {
    "id": "kompos-ampas-poc",
    "title": "Kompos Padat dari Ampas Sisa POC (Metode Ember Bertutup)",
    "sourceFile": "Panduan Praktis Membuat Kompos Padat dari Ampas POC (Ember Bertutup).pdf",
    "category": "pupuk",
    "categoryLabel": "Pupuk & Kompos",
    "icon": "♻️",
    "summary": "Mengubah ampas saringan POC menjadi humus hitam gembur dalam 3–4 minggu memakai ember bertutup, kardus bekas & tanah.",
    "tags": [
      "kompos",
      "ampas poc",
      "ember",
      "ember bertutup",
      "kardus",
      "tanah",
      "humus",
      "3-4 minggu",
      "februari",
      "tes peras",
      "aduk"
    ],
    "sections": [
      {
        "heading": "1. Perbandingan Bahan & Persiapan Ember (1 : 2 : 1)",
        "type": "table",
        "headers": [
          "Komponen",
          "Takaran",
          "Syarat & Fungsi Utama"
        ],
        "rows": [
          [
            "Ember Plastik Bertutup",
            "1 buah (ukuran sedang 5–10 L) + tutup rapat",
            "Beri <strong>6–8 lubang udara kecil</strong> (paku/solder Ø 3–4 mm) hanya di <strong>bagian dinding atas ember</strong> (di atas batas tumpukan kompos) &amp; 2–3 lubang kecil di tutup. Bagian dasar ember dibiarkan rapat tanpa lubang (atau dialasi kardus tebal) agar lindi tidak mengotori lantai teras."
          ],
          [
            "Ampas Sisa POC",
            "1 bagian",
            "Sisa padatan kulit pisang, tauge, bawang/teh setelah POC cair disaring. Sumber nitrogen dan kelembapan."
          ],
          [
            "Kardus Bekas / Serbuk Kayu",
            "2 bagian (1,5 jika media tanam kering)",
            "Kardus cokelat biasa (lepas selotip/staples &amp; hindari kardus licin berlapis plastik). Sumber karbon &amp; penyerap air berlebih."
          ],
          [
            "Tanah Biasa / Media Tanam",
            "1 bagian (1–2 genggam per lapis)",
            "Sumber mikroorganisme pengurai alami, penetral keasaman ampas, dan penahan bau."
          ]
        ]
      },
      {
        "heading": "2. Langkah Pembuatan Kompos di Ember Bertutup",
        "type": "steps",
        "items": [
          "<strong>Tiriskan &amp; Cacah Ampas:</strong> Biarkan ampas POC di saringan selama 15–30 menit agar airnya turun. Cacah potongan besar agar cepat hancur.",
          "<strong>Beri Bantalan Dasar Ember:</strong> Masukkan lapisan sobekan kardus kering ukuran 2–3 cm setebal ±3–4 cm di dasar ember sebagai penyerap kelembapan awal.",
          "<strong>Susun Berlapis &amp; Tes Peras:</strong> Masukkan adonan campuran ampas POC, sobekan kardus (yang sudah diremas agar tidak menempel), dan tanah. Cek dengan tes peras: kelembapan pas terasa seperti <strong>spons cuci piring yang sudah diperas</strong> (lembap tanpa menetes air). Jika terlalu basah, tambah sobekan kardus.",
          "<strong>Tutup dengan Lapisan Tanah Tipis:</strong> Taburi sedikit tanah kering atau sobekan kardus di bagian paling atas tumpukan agar lalat buah tidak bertelur dan aroma tetap segar.",
          "<strong>Tutup Rapat &amp; Simpan di Tempat Teduh:</strong> Pasang tutup ember (memastikan lubang ventilasi atas tidak tertutup) dan taruh di sudut teduh teras lantai 2 yang tidak terkena hujan langsung.",
          "<strong>Aduk Berkala Tiap 5–7 Hari:</strong> Buka tutup ember setiap <strong>5–7 hari sekali</strong>, aduk tumpukan memakai sekop kecil/kayu dari bawah ke atas selama 1 menit agar oksigen masuk merata, lalu tutup kembali."
        ]
      },
      {
        "heading": "3. Ciri Matang (3–4 Minggu) & Cara Pakai",
        "type": "list",
        "items": [
          "<strong>Tanda kompos matang:</strong> Warna cokelat tua kehitaman, tekstur remah gembur seperti tanah hutan, bentuk ampas &amp; kardus sudah hancur menyatu, suhu ember kembali sejuk, dan berbau harum tanah lembap.",
          "<strong>Cara aplikasi di pot cabai:</strong> Taburkan setebal <strong>2–3 cm</strong> di permukaan pot cabai besar (terutama di bulan Februari/puncak panen). Sisakan jarak kosong <strong>3–5 cm dari pangkal batang utama</strong>, lalu siram sore hari.",
          "<strong>Pemakaian ulang ember:</strong> Sisakan 1–2 genggam kompos matang di dasar ember sebagai starter mikroba agar batch kompos berikutnya matang lebih cepat."
        ]
      }
    ]
  },
  {
    "id": "cangkang-telur",
    "title": "Tepung Cangkang Telur Halus & Takaran per Pot",
    "sourceFile": "Panduan Cangkang Telur Halus & Takaran.pdf",
    "category": "pupuk",
    "categoryLabel": "Pupuk & Kompos",
    "icon": "🥚",
    "summary": "Cara mensterilkan & menggiling cangkang telur menjadi kalsium organik, lengkap dengan takaran bulanan tiap ukuran pot.",
    "tags": [
      "cangkang telur",
      "kalsium",
      "busuk ujung buah",
      "blossom end rot",
      "1 sdm",
      "2 sdm",
      "1 sdt",
      "sebulan sekali"
    ],
    "sections": [
      {
        "heading": "1. Cara Pembuatan Tepung Cangkang Telur",
        "type": "steps",
        "items": [
          "<strong>Cuci Bersih:</strong> Bilas cangkang telur hingga sisa putih/kuning telur hilang total agar tidak mengundang semut/lalat (kulit ari tipis di dalam boleh ikut).",
          "<strong>Penjemuran (1–2 Hari):</strong> Ratakan di tampah dan jemur di bawah terik matahari langsung sampai benar-benar garing dan kaku.",
          "<strong>Penggilingan &amp; Pengayakan:</strong> Remas cangkang, haluskan dengan blender kering atau ulekan hingga jadi tepung, lalu ayak dengan saringan halus.",
          "<strong>Penyimpanan:</strong> Simpan di toples kedap udara dan kering (tahan berbulan-bulan)."
        ]
      },
      {
        "heading": "2. Takaran Aplikasi (Rutin 1 Bulan Sekali)",
        "type": "table",
        "headers": [
          "Ukuran Pot",
          "Dimensi & Volume",
          "Takaran Tepung",
          "Cara Aplikasi & Siram"
        ],
        "rows": [
          [
            "Pot Besar",
            "Ø 29 cm, T 21 cm (±8–9,5 L)",
            "2 SDM (±25–30 g)",
            "Gemburkan pinggir dekat dinding pot, tabur 2 sdm &amp; aduk rata kedalaman 2–3 cm. Siram 1.000 ml (500 ml air + 500 ml pupuk)."
          ],
          [
            "Pot Sedang",
            "Ø 22 cm, T 18 cm (±3,5–4,6 L)",
            "1 SDM (±10–15 g)",
            "Gemburkan pinggir pot (jauhi batang), tabur 1 sdm &amp; tutup tanah tipis. Siram 500 ml (200 ml air + 300 ml pupuk)."
          ],
          [
            "Pot Kecil (A &amp; B)",
            "Ø 13–15 cm (±1–1,4 L)",
            "1 SDT (±5 g)",
            "Buat parit melingkar di pinggir pot, tabur 1 sdt &amp; tutup tanah. Siram 200 ml (100 ml air + 100 ml pupuk)."
          ]
        ]
      },
      {
        "heading": "3. Manfaat Utama pada Cabai & Zinnia",
        "type": "list",
        "items": [
          "<strong>Pada Cabai:</strong> Mencegah penyakit busuk ujung buah (<em>Blossom End Rot</em>) dan mempertebal dinding buah.",
          "<strong>Pada Zinnia:</strong> Kalsium memperkuat struktur dinding sel batang agar tangkai bunga kokoh dan tidak mudah patah/terkulai.",
          "<strong>Catatan:</strong> Selalu aduk serbuk ke dalam lapisan tanah atas agar tidak hanyut terbawa air siraman."
        ]
      }
    ]
  },
  {
    "id": "racikan-media-tanam-pot",
    "title": "Racikan Media Tanam Poros & Anti-Padat untuk Pot Lantai 2",
    "sourceFile": "Catatan Kebun — Racikan Media Tanam Poros Pot Lantai 2.txt",
    "category": "pupuk",
    "categoryLabel": "Pupuk & Kompos",
    "icon": "🧱",
    "summary": "Komposisi media tanam 1:1:1 agar tanah pot tidak memadat saat disiram tiap sore dan akar tidak kepanasan oleh pantulan teras lantai 2.",
    "tags": [
      "media tanam",
      "racikan tanah",
      "sekam bakar",
      "poros",
      "drainase",
      "mulsa",
      "tanah padat",
      "ganti pot"
    ],
    "sections": [
      {
        "heading": "1. Komposisi Media Tanam Ideal (Rasio 1 : 1 : 1)",
        "type": "list",
        "items": [
          "<strong>1 bagian Tanah Gembur / Tanah Kebun:</strong> Penopang akar dan penyimpan air dasar.",
          "<strong>1 bagian Kompos Matang (hasil Ember Bertutup):</strong> Sumber humus, mikroba baik, dan penggembur alami.",
          "<strong>1 bagian Sekam Bakar (atau campuran Sekam Bakar + Sekam Mentah Lapuk):</strong> Menjaga rongga udara (porositas) agar air siraman sore 1.500–1.800 ml lancar mengalir dan tanah tidak membatu.",
          "<strong>Tambahan Dasar Kalsium:</strong> Campurkan <strong>1–2 sdm tepung cangkang telur halus</strong> ke dalam adonan media sebelum bibit ditanam."
        ]
      },
      {
        "heading": "2. Susunan Lapisan di Dalam Pot (Dari Bawah ke Atas)",
        "type": "steps",
        "items": [
          "<strong>Lapisan Drainase Dasar (2–3 cm):</strong> Taruh pecahan genteng kecil, kerikil kasar, atau sabut kelapa di dasar pot menutupi lubang agar tanah tidak menyumbat aliran keluar air.",
          "<strong>Isi Media Tanam Campuran:</strong> Masukkan campuran media 1:1:1 hingga 3–4 cm di bawah bibir pot (sisakan ruang bibir pot agar air siraman tidak meluap keluar).",
          "<strong>Lapisan Mulsa Permukaan (1–2 cm):</strong> Setelah tanaman tumbuh, tutup permukaan tanah dengan sekam kasar atau sabut kelapa (sisakan jarak 3 cm dari batang) untuk meredam panas pantulan atap seng &amp; lantai beton."
        ]
      }
    ]
  },
  {
    "id": "cacing-tanah-gembur-drainase",
    "title": "Menggemburkan Tanah & Mencegah Air Menggenang Menggunakan Hewan (Cacing Tanah)",
    "sourceFile": "Catatan Kebun — Penggemburan Tanah & Drainase Alami dengan Cacing Tanah.txt",
    "category": "pupuk",
    "categoryLabel": "Pupuk, Media & Tanah",
    "icon": "🪱",
    "summary": "Cara memanfaatkan cacing tanah (Lumbricus / cacing merah) di dalam pot untuk membuat terowongan drainase anti-genang dan menghasilkan kascing penyubur akar.",
    "tags": [
      "hewan",
      "cacing tanah",
      "cacing merah",
      "lumbricus",
      "tanah gembur",
      "air menggenang",
      "genangan air",
      "drainase",
      "aerasi",
      "kascing",
      "lubang udara",
      "tanah padat"
    ],
    "sections": [
      {
        "heading": "1. Cara Kerja Hewan Cacing Tanah di Dalam Pot",
        "type": "list",
        "items": [
          "<strong>Membuka saluran air vertikal &amp; horizontal (anti-genang):</strong> Cacing tanah bergerak menembus lapisan tanah yang mulai memadat dan membuat ribuan terowongan mikro. Saat kamu menyiram sore hari, air langsung meresap turun ke lubang dasar pot tanpa menggenang di permukaan.",
          "<strong>Memasukkan oksigen ke zona perakaran:</strong> Terowongan cacing menjadi jalur pertukaran udara sehingga akar cabai dan Zinnia bernapas lega dan terhindar dari pembusukan akar.",
          "<strong>Menghasilkan Kascing (pupuk organik terbaik):</strong> Kotoran cacing (kascing) kaya akan mikroba baik, asam humat, serta unsur hara siap serap yang membuat struktur tanah tetap remah gembur dan tidak membatu.",
          "<strong>Hewan pendamping alami lainnya:</strong> Selain cacing tanah, keberadaan <strong>kutu kayu kecil (<em>Isopoda</em>)</strong> atau <strong>kaki seribu kecil pemakan serasah</strong> di lapisan mulsa permukaan juga aman karena membantu menghancurkan potongan daun kering/kompos menjadi humus halus (berbeda dengan ulat daun yang memakan daun hijau)."
        ]
      },
      {
        "heading": "2. Jenis Cacing yang Tepat & Jumlah Ekor per Ukuran Pot",
        "type": "table",
        "headers": [
          "Ukuran Pot",
          "Jumlah Cacing Aman",
          "Catatan Penempatan di Teras Lantai 2"
        ],
        "rows": [
          [
            "Pot Besar (Ø 29 cm • ±9,5 L)",
            "<strong>4 – 6 ekor</strong> cacing tanah dewasa",
            "Ukuran paling ideal untuk memelihara cacing tanah karena volume media besar dan suhu bagian dalam pot lebih stabil."
          ],
          [
            "Pot Sedang (Ø 22 cm • ±4,6 L)",
            "<strong>2 – 3 ekor</strong> cacing tanah dewasa",
            "Wajib memakai lapisan mulsa permukaan agar cacing tidak kepanasan saat siang hari."
          ],
          [
            "Pot Kecil A &amp; B (Ø 13–15 cm)",
            "<strong>Tidak disarankan</strong> (maks. 1 ekor kecil)",
            "Volume tanah pot kecil terlalu sempit dan cepat panas di teras lantai 2 sehingga cacing mudah stres/kabur."
          ]
        ]
      },
      {
        "heading": "3. Tata Cara Memasukkan & Merawat Cacing Tanah di Pot",
        "type": "steps",
        "items": [
          "<strong>Pilih cacing tanah yang sehat:</strong> Gunakan cacing tanah merah/lokal (<em>Lumbricus rubellus</em> atau cacing tanah kebun yang lincah berwarna kemerahan). Hindari cacing pita/cacing pipih predator.",
          "<strong>Basahi media tanam terlebih dahulu:</strong> Siram tanah pot hingga lembap merata pada sore hari (sekitar pukul 17.00 WIB saat suhu teras sudah teduh dan sejuk).",
          "<strong>Buat lubang kecil &amp; masukkan cacing:</strong> Gali lubang dangkal sedalam 3–5 cm di pinggir pot (sekitar 8–10 cm dari batang utama tanaman), taruh cacing di dalamnya, lalu tutup tipis dengan tanah gembur tanpa ditekan keras.",
          "<strong>Beri pakan organik &amp; mulsa peneduh:</strong> Taburkan segenggam <strong>kompos matang ampas POC</strong> di atas tanah dan tutup dengan <strong>mulsa sekam atau daun kering remah setebal 1–2 cm</strong>. Mulsa menjaga kelembapan dan melindungi cacing dari panas atap seng.",
          "<strong>Jaga kelembapan konsisten (siram sore rutin):</strong> Cacing bernapas melalui kulit yang lembap. Penyiraman rutin tiap sore membuat cacing betah tinggal di dalam pot dan tidak merayap keluar."
        ]
      },
      {
        "heading": "4. Pantangan Agar Cacing Tanah Tidak Mati atau Kabur dari Pot",
        "type": "list",
        "items": [
          "<strong>Jangan beri pupuk kimia sintetis atau air garam:</strong> Bahan kimia pekat akan membakar kulit cacing. Cukup gunakan pupuk organik alami seperti <strong>POC 1, POC 2, kompos ember, dan tepung cangkang telur</strong> yang justru disukai cacing.",
          "<strong>Jangan masukkan sisa makanan berminyak, daging, atau kulit jeruk/bawang mentah dalam jumlah banyak:</strong> Sisa minyak dan daging membusuk panas di pot, sedangkan bawang mentah pekat membuat cacing kepanasan dan kabur.",
          "<strong>Pastikan lubang bawah pot tidak tertutup rapat:</strong> Jika lubang bawah pot tersumbat total sehingga air tergenang berhari-hari, cacing akan naik ke permukaan mencari udara karena kehabisan oksigen."
        ]
      }
    ]
  },
  {
    "id": "teknis-potong-pucuk-cabai",
    "title": "Panduan Teknis Pemotongan Pucuk (Topping) Khusus Pohon Cabai",
    "sourceFile": "Catatan Kebun — Teknis Potong Pucuk Cabai.txt",
    "category": "pucuk",
    "categoryLabel": "Potong Pucuk & Pruning",
    "icon": "✂️",
    "summary": "Cara kerja hormon Auksin vs Sitokinin pada cabai, waktu ideal 8–12 daun sejati (20–25 HSS), sterilisasi alat, dan sudut potong miring 45°.",
    "tags": [
      "teknis potong pucuk",
      "potong pucuk cabai",
      "topping cabai",
      "auksin",
      "sitokinin",
      "45 derajat",
      "alkohol 70%",
      "daun sejati",
      "cabai"
    ],
    "sections": [
      {
        "heading": "1. Prinsip Fisiologis (Dominansi Apikal pada Cabai)",
        "type": "list",
        "items": [
          "<strong>Auksin vs Sitokinin:</strong> Pucuk utama cabai memproduksi hormon <strong>Auksin (IAA)</strong> yang mengalir ke bawah untuk menahan tunas ketiak daun agar tetap tidur (dorman).",
          "<strong>Efek pemotongan pucuk:</strong> Ketika pucuk utama dipotong, aliran auksin terputus sehingga hormon <strong>Sitokinin</strong> dari akar langsung memicu tunas-tunas ketiak daun tumbuh serentak menjadi banyak cabang produktif."
        ]
      },
      {
        "heading": "2. Langkah Teknis Potong Pucuk Cabai (Step-by-Step)",
        "type": "steps",
        "items": [
          "<strong>Tentukan Waktu Ideal:</strong> Lakukan saat bibit cabai memiliki <strong>8–12 helai daun sejati</strong> (tinggi batang sekitar 15–25 cm, usia 20–28 hari setelah pindah tanam). Hindari memotong terlalu dini (&lt;6 daun) atau saat batang bawah sudah berkayu keras.",
          "<strong>Sterilkan Gunting / Cutter:</strong> Usap bilah gunting atau pisau tajam dengan <strong>Alkohol 70%</strong> sebelum memotong untuk mencegah infeksi jamur/bakteri masuk ke jaringan batang.",
          "<strong>Potong Miring Sudut 45°:</strong> Potong miring <strong>45 derajat</strong> tepat <strong>0,5–1 cm di atas pasangan daun ke-4 atau ke-5</strong> dari bawah. Potongan miring membuat air embun/siraman langsung meluncur turun dan tidak menggenang di luka batang.",
          "<strong>Lakukan Pagi Hari Cerah:</strong> Potong pada pukul 07.00–09.00 WIB agar getah luka cepat mengering terkena angin pagi.",
          "<strong>Perawatan 48 Jam Pasca-Potong:</strong> Simpan pot di tempat yang mendapat cahaya pagi lembut (hindari sengatan terik tengah hari selama 1–2 hari pertama) dan beri nutrisi ringan <strong>POC 2 vegetatif (2 sdm / 1 L air)</strong> untuk memicu tunas cabang."
        ]
      }
    ]
  },
  {
    "id": "teknis-potong-pucuk-zinnia",
    "title": "Panduan Teknis Pemotongan Pucuk (Pinching) Khusus Bunga Zinnia",
    "sourceFile": "Catatan Kebun — Teknis Potong Pucuk Zinnia.txt",
    "category": "pucuk",
    "categoryLabel": "Potong Pucuk & Pruning",
    "icon": "✂️",
    "summary": "Waktu tepat pinching Zinnia (tinggi 15–20 cm / 3–4 pasang daun sejati sebelum kuncup muncul) dan teknik cubit bersih pada batang berongga.",
    "tags": [
      "teknis potong pucuk",
      "potong pucuk zinnia",
      "pinching zinnia",
      "batang berongga",
      "die-back",
      "pasang daun",
      "zinnia"
    ],
    "sections": [
      {
        "heading": "1. Karakteristik Batang Zinnia & Waktu Pinching",
        "type": "list",
        "items": [
          "<strong>Wajib sebelum kuncup bunga pertama muncul:</strong> Lakukan pemotongan pucuk saat Zinnia mencapai tinggi <strong>15–20 cm</strong> dan memiliki <strong>3–4 pasang daun sejati</strong> (sekitar 20–25 HSS).",
          "<strong>Perhatian pada batang berongga:</strong> Batang muda Zinnia bersifat lunak dan berongga di bagian tengah, sehingga teknik pemotongannya harus bersih tanpa menyisakan potongan ruas kosong terlalu panjang."
        ]
      },
      {
        "heading": "2. Langkah Teknis Pinching Zinnia (Step-by-Step)",
        "type": "steps",
        "items": [
          "<strong>Tentukan Titik Potong:</strong> Hitung 3 atau 4 pasang daun sejati dari bagian bawah batang utama (di atas daun lembaga/kotiledon).",
          "<strong>Cubit Bersih atau Gunakan Silet Steril:</strong> Cubit pucuk teratas (sepanjang 2–4 cm) menggunakan kuku jari yang bersih atau potong memakai silet tajam steril alkohol 70% tepat <strong>0,5 cm di atas buku pasangan daun ke-3 atau ke-4</strong>.",
          "<strong>Jangan Sisakan Ruas Batang Panjang:</strong> Menyisakan batang kosong terlalu tinggi di atas buku daun akan membuat bagian ujung tersebut membusuk kering (<em>die-back</em>).",
          "<strong>Beri Sinar Matahari Penuh &amp; Air Stabil:</strong> Tempatkan pot Zinnia di titik teras lantai 2 yang mendapat sinar matahari minimal <strong>6–8 jam/hari</strong> dan jaga kelembapan media stabil agar muncul 4–8 tangkai bunga samping secara serentak."
        ]
      }
    ]
  },
  {
    "id": "cabai-dengan-potong-pucuk",
    "title": "Cabai Pot Dengan Potong Pucuk (Topping): Keunggulan, Timeline & Perawatan",
    "sourceFile": "Catatan Kebun — Cabai Pot Dengan Potong Pucuk.txt",
    "category": "pucuk",
    "categoryLabel": "Potong Pucuk & Pruning",
    "icon": "🌶️",
    "summary": "Panduan lengkap budidaya cabai pot dengan metode potong pucuk: postur rimbun pendek, hasil buah jauh lebih lebat, timeline H+1 s/d H+30, & perawatan khusus.",
    "tags": [
      "cabai potong pucuk",
      "dengan potong pucuk",
      "topping cabai",
      "cabai rimbun",
      "timeline",
      "cabang lateral",
      "pot besar"
    ],
    "sections": [
      {
        "heading": "1. Karakteristik & Keunggulan Cabai Dengan Potong Pucuk",
        "type": "list",
        "items": [
          "<strong>Arsitektur tajuk pendek &amp; melebar:</strong> Tinggi pohon terkendali di kisaran <strong>40–70 cm</strong> dengan bentuk seperti semak/mangkuk sehingga kokoh tertiup angin di teras lantai 2.",
          "<strong>Jumlah cabang &amp; panen jauh lebih lebat:</strong> Menghasilkan <strong>6–12+ cabang lateral produktif</strong> (masing-masing membentuk percabangan Y pembawa bunga), sehingga total panen per pot jauh melampaui pohon tanpa potong pucuk.",
          "<strong>Waktu panen sedikit lebih mundur:</strong> Bunga pertama muncul sekitar <strong>55–65 HSS</strong> dan panen perdana sekitar <strong>85–100 HSS</strong> (mundur ±10–14 hari untuk membangun kerangka cabang, lalu panen berlipat ganda)."
        ]
      },
      {
        "heading": "2. Timeline Perkembangan Pasca-Potong Pucuk",
        "type": "steps",
        "items": [
          "<strong>H+1 s/d H+5 (Fase Pemulihan):</strong> Pertumbuhan tinggi berhenti total sementara tanaman menutup luka potongan dan mengalihkan aliran hormon ke bawah.",
          "<strong>H+7 s/d H+14 (Pecah Tunas):</strong> Tunas-tunas aksilar di ketiak daun terbawah mulai memecah dan tumbuh serentak ke segala arah.",
          "<strong>H+15 s/d H+30 (Pembentukan Kanopi):</strong> Terbentuk 4–8 cabang baru mengelilingi batang utama yang segera membentuk percabangan Y pembawa bunga."
        ]
      },
      {
        "heading": "3. Syarat Perawatan Khusus Cabai Potong Pucuk",
        "type": "list",
        "items": [
          "<strong>Wajib gunakan Pot Besar (Ø 29 cm / ±9,5 L):</strong> Tajuk yang rimbun membutuhkan volume akar luas agar nutrisi dan air mencukupi seluruh cabang.",
          "<strong>Kebutuhan air lebih tinggi:</strong> Karena jumlah daun jauh lebih banyak, penguapan (transpirasi) meningkat—pastikan penyiraman sore rutin <strong>1.500–1.800 ml</strong>.",
          "<strong>Wajib pruning/rempel daun tua bagian bawah:</strong> Karena tajuk rapat, pangkas daun tua di bawah cabang Y agar sirkulasi udara lancar dan tidak lembap berjamur."
        ]
      }
    ]
  },
  {
    "id": "cabai-tanpa-potong-pucuk",
    "title": "Cabai Pot Tanpa Potong Pucuk (Alami): Keunggulan, Postur & Perawatan",
    "sourceFile": "Catatan Kebun — Cabai Pot Tanpa Potong Pucuk.txt",
    "category": "pucuk",
    "categoryLabel": "Potong Pucuk & Pruning",
    "icon": "🌿",
    "summary": "Panduan budidaya cabai pot secara alami tanpa potong pucuk: tumbuh tinggi vertikal, panen lebih cepat (75–85 HSS), cocok untuk pot sedang, & hemat ruang.",
    "tags": [
      "cabai tanpa potong pucuk",
      "tanpa potong pucuk",
      "cabai alami",
      "panen cepat",
      "pot sedang",
      "ajir",
      "cabang y"
    ],
    "sections": [
      {
        "heading": "1. Karakteristik & Keunggulan Cabai Tanpa Potong Pucuk",
        "type": "list",
        "items": [
          "<strong>Arsitektur tinggi ramping vertikal:</strong> Pohon tumbuh menjulang lurus setinggi <strong>80–120+ cm</strong> dengan 1 batang utama yang baru membelah menjadi cabang Y alami di ketinggian 30–50 cm.",
          "<strong>Panen pertama lebih cepat:</strong> Karena tidak mengalami fase jeda pemulihan potong pucuk, bunga pertama muncul lebih awal sekitar <strong>45–55 HSS</strong> dan panen pertama sudah bisa dipetik pada <strong>75–85 HSS</strong>.",
          "<strong>Sirkulasi udara pangkal batang sangat terbuka:</strong> Jarak antara permukaan tanah pot dengan tajuk daun bawah cukup tinggi sehingga pangkal batang lebih kering dan minim risiko jamur tanah."
        ]
      },
      {
        "heading": "2. Kapan Sebaiknya Memilih Cabai Tanpa Potong Pucuk?",
        "type": "list",
        "items": [
          "<strong>Menggunakan Pot Sedang (Ø 22 cm • ±4,6 L):</strong> Sangat cocok untuk pot berukuran sedang di teras yang ruang melebarnya terbatas.",
          "<strong>Ingin cepat panen perdana:</strong> Ideal untuk tanam gelombang kedua (semisal semai awal Januari) agar cabai sudah panen sebelum posisi matahari bergeser jauh ke Utara pada Mei–Juli.",
          "<strong>Varietas cabai rawit bertajuk alami rimbun:</strong> Beberapa jenis cabai rawit lokal sudah otomatis memecah banyak cabang samping meski tanpa dipotong pucuknya."
        ]
      },
      {
        "heading": "3. Perawatan Khusus Cabai Tanpa Potong Pucuk",
        "type": "list",
        "items": [
          "<strong>Pasang ajir / bilah bambu penopang:</strong> Karena batang tumbuh tinggi vertikal, pasang ajir setinggi 80–100 cm dan ikat longgar membentuk angka 8 agar pohon tidak patah saat tertiup angin kencang hujan sore di teras lantai 2.",
          "<strong>Tetap rempel tunas air di bawah cabang Y:</strong> Buang tunas-tunas kecil yang tumbuh di batang bawah sebelum cabang Y utama agar fokus nutrisi langsung menuju puncak pembawa buah."
        ]
      }
    ]
  },
  {
    "id": "zinnia-dengan-potong-pucuk",
    "title": "Zinnia Pot Dengan Potong Pucuk (Pinching): Rimbun Bouquet & Tahan Angin",
    "sourceFile": "Catatan Kebun — Zinnia Pot Dengan Potong Pucuk.txt",
    "category": "pucuk",
    "categoryLabel": "Potong Pucuk & Pruning",
    "icon": "💐",
    "summary": "Keunggulan Zinnia pot dengan potong pucuk: tampilan penuh seperti buket bunga (6–12 kuntum serentak), batang pendek kokoh tanpa ajir, & mekar awet 6–8 minggu.",
    "tags": [
      "zinnia potong pucuk",
      "dengan potong pucuk",
      "pinching zinnia",
      "bouquet in a pot",
      "mekar serentak",
      "tahan angin",
      "zinnia"
    ],
    "sections": [
      {
        "heading": "1. Keunggulan Zinnia Dengan Potong Pucuk (Bouquet in a Pot)",
        "type": "list",
        "items": [
          "<strong>Postur pendek, rimbun &amp; kokoh tanpa ajir:</strong> Percabangan muncul rendah dari buku daun bawah sehingga pusat gravitasi tanaman rendah dan sangat tahan terpaan angin di teras lantai 2.",
          "<strong>6–12 bunga mekar serentak:</strong> Menghasilkan banyak tangkai bunga lateral dengan ukuran kelopak seragam sehingga satu pot terlihat penuh seperti buket bunga hidup.",
          "<strong>Masa indah jauh lebih panjang (6–8 minggu):</strong> Meski waktu mekar pertama mundur 1–2 minggu (sekitar <strong>55–65 HSS</strong>), tangkai-tangkai bunga samping akan bermekaran susul-menyusul selama 6–8 minggu."
        ]
      },
      {
        "heading": "2. Perawatan Khusus Zinnia Potong Pucuk",
        "type": "list",
        "items": [
          "<strong>Wajib rempel daun tua bagian dalam &amp; bawah:</strong> Tajuk Zinnia hasil potong pucuk sangat rimbun sehingga kelembapan mudah terperangkap. Pangkas daun tua bagian bawah agar terhindar dari <strong>Jamur Embun Tepung (Powdery Mildew)</strong>.",
          "<strong>Rutin deadheading bunga layu:</strong> Gunting bunga yang warnanya sudah pudar di atas pasangan daun sehat agar tunas bunga generasi berikutnya terus bermunculan.",
          "<strong>Cocok untuk varietas sedang–tinggi:</strong> Sangat disarankan untuk menanam jenis <em>Zinnia Elegans</em>, <em>California Giant</em>, atau <em>Pompon</em> di dalam pot."
        ]
      }
    ]
  },
  {
    "id": "zinnia-tanpa-potong-pucuk",
    "title": "Zinnia Pot Tanpa Potong Pucuk (Alami): Bunga Tunggal Jumbo & Mekar Cepat",
    "sourceFile": "Catatan Kebun — Zinnia Pot Tanpa Potong Pucuk.txt",
    "category": "pucuk",
    "categoryLabel": "Potong Pucuk & Pruning",
    "icon": "🌼",
    "summary": "Keunggulan Zinnia pot tanpa potong pucuk: mekar paling cepat (45–55 HSS), menghasilkan kuntum bunga utama berukuran jumbo, & ideal untuk varietas kerdil atau pot kecil.",
    "tags": [
      "zinnia tanpa potong pucuk",
      "tanpa potong pucuk",
      "bunga jumbo",
      "thumbelina",
      "pot kecil",
      "bunga potong",
      "zinnia"
    ],
    "sections": [
      {
        "heading": "1. Keunggulan Zinnia Tanpa Potong Pucuk",
        "type": "list",
        "items": [
          "<strong>Mekar paling cepat (45–55 HSS):</strong> Tanaman langsung memfokuskan seluruh energinya ke pucuk utama sehingga kuncup pertama segera mekar tanpa menunggu pembentukan cabang samping.",
          "<strong>Ukuran bunga utama maksimal (Jumbo):</strong> Menghasilkan 1 kuntum bunga terminal berdiameter sangat besar dengan kelopak berlapis penuh, diikuti 2–4 bunga samping berukuran lebih kecil.",
          "<strong>Sirkulasi udara pangkal batang lancar:</strong> Batang tunggal yang tegak membuat angin mengalir bebas di sela-sela daun sehingga risiko jamur daun lebih rendah."
        ]
      },
      {
        "heading": "2. Kapan Memilih Zinnia Tanpa Potong Pucuk & Perawatannya",
        "type": "list",
        "items": [
          "<strong>Ideal untuk Zinnia kerdil (<em>Thumbelina / Profusion</em>) &amp; Pot Kecil (Ø 13–15 cm):</strong> Varietas kerdil sudah rimbun alami tanpa perlu dipangkas, dan pot kecil memang lebih pas menopang 1 batang utama.",
          "<strong>Pasang ajir tipis untuk varietas tinggi:</strong> Jika menanam varietas tinggi tanpa potong pucuk di teras lantai 2, pasang lidi/bambu kecil penyangga agar tangkai bunga jumbo tidak rebah saat terkena hujan atau angin.",
          "<strong>Sangat cocok untuk indukan penyerbukan buatan:</strong> Kuntum utama yang besar dan tegak memudahkan proses penyerbukan manual (<em>hand pollination</em>) dan pembungkusan kantung organza."
        ]
      }
    ]
  },
  {
    "id": "pruning-daun-cabai",
    "title": "Panduan Lengkap Pruning (Perempelan) Daun pada Pohon Cabai",
    "sourceFile": "Catatan Kebun — Pruning Daun pada Pohon Cabai.txt",
    "category": "pucuk",
    "categoryLabel": "Potong Pucuk & Pruning",
    "icon": "🍃",
    "summary": "Aturan kapan, bagian daun mana yang wajib dipangkas (tunas air, daun tua bawah, daun dalam rimbun), dan batas aman agar buah cabai makin lebat.",
    "tags": [
      "pruning",
      "pruning daun",
      "perempelan",
      "rempel daun",
      "tunas air",
      "daun tua",
      "daun bawah",
      "cabang y",
      "cabai",
      "sirkulasi udara"
    ],
    "sections": [
      {
        "heading": "1. Tujuan Pruning Daun Cabai (Berbeda dengan Potong Pucuk)",
        "type": "list",
        "items": [
          "<strong>Fokus energi ke bunga &amp; buah:</strong> Daun tua di bagian bawah batang sudah tidak aktif berfotosintesis secara maksimal, tetapi tetap menyedot air dan nutrisi dari akar.",
          "<strong>Membuka sirkulasi udara di teras lantai 2:</strong> Tajuk cabai hasil potong pucuk sangat rimbun. Pruning mengurangi kelembapan terperangkap sehingga jamur embun tepung, kutu daun, dan lalat buah sulit bersembunyi.",
          "<strong>Sinar matahari menembus ke dalam tajuk:</strong> Cahaya matahari pagi/sore bisa menyinari batang cabang Y sehingga bakal bunga tidak mudah rontok."
        ]
      },
      {
        "heading": "2. Jenis Daun & Tunas yang Wajib Dipruning (Berdasarkan Fase)",
        "type": "table",
        "headers": [
          "Bagian yang Dipangkas",
          "Waktu & Ciri Bagian",
          "Cara & Manfaat Pangkas"
        ],
        "rows": [
          [
            "1. Tunas Air di Bawah Cabang Y",
            "Muncul di ketiak daun batang utama <strong>di bawah percabangan Y pertama</strong> saat pohon mulai berbunga (35–45 HSS).",
            "Potong/petik bersih seluruh tunas kecil di bawah cabang Y agar nutrisi 100% naik ke cabang utama pembawa buah."
          ],
          [
            "2. Daun Tua Bawah (Di Bawah Cabang Y)",
            "Daun besar paling bawah yang mulai menguning, pucat, berbintik, atau menyentuh permukaan tanah/mulsa pot.",
            "Buang bertahap saat pohon sudah tinggi &gt;30 cm dan mulai berbunga. Mencegah spora jamur tanah naik ke daun saat disiram sore."
          ],
          [
            "3. Daun Rimbun Bagian Dalam Tajuk",
            "Daun yang saling bertumpuk rapat di bagian tengah/dalam cabang sehingga menghalangi angin &amp; cahaya.",
            "Pangkas <strong>maksimal 20–25%</strong> total daun dalam sekali pangkas (jangan menggunduli pohon sekaligus agar tidak stres panas)."
          ],
          [
            "4. Daun Terserang Hama/Jamur Parah",
            "Daun keriting parah, berlubang ulat, atau tertutup bedak putih jamur tepung.",
            "Segera gunting dan buang ke plastik sampah (jangan masuk ember kompos), lalu sterilkan gunting dengan Alkohol 70%."
          ]
        ]
      },
      {
        "heading": "3. Langkah & Aturan Aman Saat Pruning Daun Cabai",
        "type": "steps",
        "items": [
          "<strong>Lakukan pada pagi hari cerah (07.00–09.30 WIB):</strong> Luka bekas petikan daun akan cepat mengering terkena angin &amp; sinar matahari pagi sehingga spora jamur tidak masuk ke jaringan batang.",
          "<strong>Gunakan gunting steril atau potong mepet pangkal tangkai daun:</strong> Jangan menarik daun ke arah bawah karena kulit batang utama cabai bisa ikut terkoyak.",
          "<strong>Jangan pruning saat cuaca mendung gelap/hujan deras:</strong> Kelembapan tinggi membuat luka bekas pangkas lambat menutup dan rawan infeksi busuk batang.",
          "<strong>Beri nutrisi pendukung setelah pruning:</strong> Siram sore seperti biasa dan lanjutkan jadwal POC 2 generatif (<strong>3 sdm / 1 L air</strong>) agar pembentukan bunga dan pembesaran buah makin cepat."
        ]
      }
    ]
  },
  {
    "id": "perawatan-zinnia-setelah-mekar",
    "title": "Perawatan Bunga Zinnia Setelah Mekar (Teknik Deadheading)",
    "sourceFile": "Catatan Kebun — Perawatan Zinnia Setelah Mekar Deadheading.txt",
    "category": "pucuk",
    "categoryLabel": "Potong Pucuk & Pruning",
    "icon": "🌺",
    "summary": "Teknik memangkas bunga Zinnia yang mulai pudar (deadheading) agar tanaman terus memproduksi kuncup bunga baru dan tidak cepat tua.",
    "tags": [
      "zinnia setelah mekar",
      "deadheading",
      "bunga layu",
      "mekar terus",
      "zinnia",
      "pangkas bunga"
    ],
    "sections": [
      {
        "heading": "1. Mengapa Bunga Zinnia Layu Wajib Dipangkas (Deadheading)?",
        "type": "list",
        "items": [
          "<strong>Mencegah tanaman berhenti berbunga:</strong> Secara alami, setelah bunga mekar dan layu, Zinnia akan mengalihkan seluruh energinya untuk mematangkan biji dan perlahan mengering.",
          "<strong>Memicu tunas bunga baru dari ketiak daun:</strong> Dengan memotong bunga yang sudah pudar (kecuali kuntum yang memang sedang dibungkus organza untuk dipanen bijinya), tanaman akan terdorong menumbuhkan 2 tunas bunga baru dari ketiak daun di bawahnya."
        ]
      },
      {
        "heading": "2. Cara Melakukan Deadheading yang Benar",
        "type": "steps",
        "items": [
          "<strong>Kenali waktu potong:</strong> Potong segera ketika warna kelopak bunga sudah mulai pudar, kusam, atau mengering di bagian tepi.",
          "<strong>Potong di atas pasangan daun sehat:</strong> Telusuri tangkai bunga layu ke arah bawah hingga bertemu pasangan daun sehat pertama di bawahnya, lalu gunting miring tepat <strong>0,5–1 cm di atas buku daun tersebut</strong> memakai gunting bersih.",
          "<strong>Siram ke tanah &amp; beri POC 2 generatif:</strong> Jaga penyiraman sore langsung ke media tanah (hindari membasahi kelopak bunga yang masih segar) dan beri <strong>POC 2 generatif (3 sdm / 1 L air)</strong> tiap 10 hari agar warna bunga berikutnya tetap cerah."
        ]
      }
    ]
  },
  {
    "id": "panen-biji-cabai",
    "title": "Pemanenan Biji pada Pohon Cabai Aku (Seleksi & Simpan Benih)",
    "sourceFile": "Catatan Kebun — Pemanenan Biji Cabai.txt",
    "category": "panen",
    "categoryLabel": "Panen & Biji Cabai",
    "icon": "🫘",
    "summary": "Cara memilih buah induk matang di pohon, ekstraksi aman dari pedas, uji tenggelam biji bernas, pengeringan teduh 3–5 hari, & penyimpanan benih.",
    "tags": [
      "panen biji",
      "biji cabai",
      "benih cabai",
      "seleksi induk",
      "uji tenggelam",
      "pengeringan",
      "simpan benih",
      "silika",
      "beras sangrai",
      "capsaicin",
      "agustus"
    ],
    "sections": [
      {
        "heading": "1. Syarat Memilih Buah Induk Cabai untuk Benih",
        "type": "list",
        "items": [
          "<strong>Ambil dari panen gelombang ke-2 atau ke-3 (Januari–Maret):</strong> Hindari mengambil benih dari buah gelombang pertama (akhir Desember) atau buah terakhir saat pohon sudah tua karena ukuran dan daya tumbuhnya kurang maksimal.",
          "<strong>Matang sempurna di pohon:</strong> Pilih cabai yang warnanya sudah <strong>merah tua penuh dan mengilap</strong> alami di pohon (jangan memetik cabai mengkal lalu diperam).",
          "<strong>Bentuk fisik &amp; kesehatan induk:</strong> Pilih buah yang bentuknya lurus mulus, berukuran paling besar di antara buah lainnya, serta berasal dari cabang pohon yang sehat bebas keriting daun, bebas busuk ujung (<em>Blossom End Rot</em>), dan bebas bercak patek.",
          "<strong>Ambil biji bagian tengah buah:</strong> Biji cabai yang terletak di <strong>sepertiga bagian tengah buah</strong> memiliki ukuran paling bernas dan tingkat perkecambahan paling tinggi dibanding biji di ujung pucuk maupun pangkal tangkai."
        ]
      },
      {
        "heading": "2. Langkah Ekstraksi & Uji Kualitas Biji (Step-by-Step)",
        "type": "steps",
        "items": [
          "<strong>Lindungi Tangan dari Pedas (Capsaicin):</strong> Wajib gunakan sarung tangan plastik atau oleskan sedikit minyak goreng ke jari sebelum membelah cabai rawit agar kulit tangan tidak terasa panas terbakar.",
          "<strong>Belah &amp; Kerok Biji Tengah:</strong> Belah buah cabai secara memanjang menggunakan pisau/cutter bersih, lalu kerok biji di bagian tengah menggunakan ujung sendok kecil atau punggung pisau.",
          "<strong>Uji Rendam Air (Seleksi Biji Bernas):</strong> Masukkan biji ke dalam gelas berisi air bersih suhu ruang selama <strong>15–30 menit</strong>. <strong>Biji yang tenggelam</strong> adalah biji padat berisi yang siap dijadikan benih; <strong>buang biji yang mengapung</strong> karena kopong dan gagal tumbuh.",
          "<strong>Bilas &amp; Tiriskan:</strong> Tiriskan biji tenggelam di saringan halus, lalu tebarkan tipis di atas piring keramik, kertas koran, atau tisu dapur agar tidak saling menumpuk."
        ]
      },
      {
        "heading": "3. Pengeringan & Penyimpanan Benih Tahan 1–2 Tahun",
        "type": "table",
        "headers": [
          "Tahapan",
          "Aturan & Waktu",
          "Alasan & Catatan Penting"
        ],
        "rows": [
          [
            "Pengeringan Teduh Berangin",
            "3 – 5 hari di tempat teduh berangin (atau jemur pagi ≤ 09.00 maks. 1–2 jam)",
            "Jangan dijemur di bawah terik siang atap seng lantai 2 karena suhu &gt;40°C dapat mematikan embrio benih."
          ],
          [
            "Tes Kekeringan Biji",
            "Kadar air rendah (patah renyah)",
            "Coba tekuk/patahkan 1 biji dengan kuku: jika berbunyi <em>'klitik'</em> dan patah renyah (tidak melengkung), biji sudah kering sempurna."
          ],
          [
            "Wadah & Penyerap Lembap",
            "Amplop kertas / plastik klip kedap udara + sedikit beras sangrai kering",
            "Beras sangrai (yang sudah didinginkan) atau bungkus kecil silica gel menyerap sisa kelembapan agar benih tidak berjamur."
          ],
          [
            "Label & Lokasi Simpan",
            "Tulis jenis cabai &amp; tanggal panen; simpan di tempat sejuk kering / laci kulkas bawah",
            "Benih tetap viabel <strong>1–2 tahun</strong> dan siap disemai kembali pada jadwal semai utama <strong>Akhir Agustus – Oktober</strong>."
          ]
        ]
      }
    ]
  },
  {
    "id": "cara-panen-cabai",
    "title": "Cara Panen Cabai yang Benar (Awet & Terus Berbuah)",
    "sourceFile": "Catatan Kebun — Cara Panen Cabai.txt",
    "category": "panen",
    "categoryLabel": "Panen & Biji Cabai",
    "icon": "🌶️",
    "summary": "Waktu petik terbaik pagi/sore, teknik mengangkat tangkai ke atas agar cabang Y tidak patah, interval petik 3–5 hari, & cara simpan cabai segar.",
    "tags": [
      "cara panen",
      "panen cabai",
      "petik cabai",
      "tangkai",
      "3-5 hari",
      "pagi hari",
      "cabang y",
      "simpan cabai",
      "puncak panen",
      "pasca panen"
    ],
    "sections": [
      {
        "heading": "1. Ciri Buah Siap Panen & Jadwal Petik",
        "type": "list",
        "items": [
          "<strong>Warna &amp; tekstur buah:</strong> Petik saat kulit cabai sudah berubah warna menjadi <strong>merah penuh atau jingga-merah merata</strong> (85–100% matang) dengan permukaan kulit licin mengilap dan terasa padat saat disentuh.",
          "<strong>Waktu panen terbaik:</strong> Lakukan pada <strong>pagi hari pukul 06.30–09.00 WIB</strong> (setelah embun mengering dan sebelum terik matahari) atau <strong>sore hari pukul 16.30–17.30 WIB</strong> agar bobot buah maksimal dan tidak cepat layu.",
          "<strong>Interval panen rutin (3–5 hari sekali):</strong> Selama fase puncak berbuah (Januari–April), petik buah matang setiap <strong>3–5 hari sekali</strong>. Membiarkan buah terlalu lama menempel di pohon akan menyedot energi tanaman dan menghambat pembesaran bakal bunga di pucuk atas."
        ]
      },
      {
        "heading": "2. Teknik Memetik Cabai Tanpa Merusak Percabangan",
        "type": "steps",
        "items": [
          "<strong>Wajib Petik Beserta Tangkainya:</strong> Petik cabai lengkap dengan tangkai buahnya yang menempel di ruas cabang. Cabai yang bertangkai utuh bertahan segar <strong>2–3 kali lebih lama</strong> dan tidak mudah busuk dari pangkal dibanding cabai yang tercabut tanpa tangkai.",
          "<strong>Dorong / Angkat Tangkai ke Arah Atas:</strong> Pegang pangkal buah cabai menggunakan ibu jari dan telunjuk, lalu <strong>angkat atau sentil tangkainya ke arah atas</strong> (berlawanan arah menggantungnya buah) hingga pangkal tangkai terlepas bersih dari buku cabang (<em>node</em>).",
          "<strong>Jangan Ditarik Paksa ke Bawah:</strong> Menarik buah ke bawah berisiko merobek kulit batang atau mematahkan percabangan Y yang sedang menopang banyak kuncup bunga baru.",
          "<strong>Gunakan Gunting Kecil untuk Tangkai Keras:</strong> Jika tangkai buah terlalu liat atau posisinya berhimpitan rapat dengan bunga muda, potong pangkal tangkainya memakai gunting kecil bersih."
        ]
      },
      {
        "heading": "3. Perawatan Pohon Pasca-Panen & Penyimpanan Buah",
        "type": "list",
        "items": [
          "<strong>Isi ulang nutrisi setelah panen lebat:</strong> Lanjutkan penyiraman rutin setiap sore (1.500–1.800 ml untuk Pot Besar) dan kocorkan POC fase generatif (<strong>3 sdm / 1 L air</strong> tiap 7–10 hari) agar gelombang bunga berikutnya tetap lebat dan tidak rontok.",
          "<strong>Perempelan daun tua sekalian panen:</strong> Sambil memetik cabai, buang daun-daun tua yang menguning di bagian bawah tajuk agar aliran udara di teras lantai 2 tetap lancar dan bebas jamur.",
          "<strong>Cara menyimpan cabai segar agar awet 2–3 minggu:</strong> Jangan mencuci cabai sebelum disimpan. Masukkan cabai bertangkai utuh ke wadah tertutup yang dialasi tisu dapur kering, tambahkan <strong>1 siung bawang putih kupas</strong> sebagai antibakteri alami penyerap lembap, lalu simpan di laci sayur kulkas."
        ]
      }
    ]
  },
  {
    "id": "pestisida-bawang-putih",
    "title": "Pestisida Organik Bawang Putih (Kutu Daun / Aphids)",
    "sourceFile": "Panduan Pestisida Organik Bawang Putih.pdf",
    "category": "hama",
    "categoryLabel": "Hama & Benih",
    "icon": "🧄",
    "summary": "Resep biang alisin bawang putih (maserasi 24–48 jam) dan rasio pengenceran 1:20 (cegah) serta 1:10 (serangan).",
    "tags": [
      "pestisida",
      "bawang putih",
      "kutu daun",
      "aphids",
      "alisin",
      "1:20",
      "1:10",
      "50 ml",
      "100 ml",
      "semut",
      "patch test"
    ],
    "sections": [
      {
        "heading": "1. Bahan & Pembuatan Konsentrat Biang (1 Liter)",
        "type": "steps",
        "items": [
          "<strong>Siapkan Bahan:</strong> 100 g bawang putih segar (1 bonggol utuh), 1 L air non-klorin (air hujan/sumur), 1 sdt (5 ml) sabun cuci piring cair (perekat), opsional: 2 sdm (30 ml) minyak sayur + 3–5 cabai rawit.",
          "<strong>Penghancuran:</strong> Kupas kulit luar bawang putih, potong kecil, blender bersama 500 ml air &amp; 2 sdm minyak sayur hingga menjadi pasta halus.",
          "<strong>Maserasi (24–48 Jam):</strong> Tuang ke wadah tertutup, tambahkan sisa 500 ml air (total 1 L), simpan di tempat gelap/teduh selama <strong>24–48 jam</strong>.",
          "<strong>Penyaringan &amp; Perekat:</strong> Saring dengan kain halus sampai bebas ampas agar tidak menyumbat nozel semprotan. Masukkan 1 sdt sabun cair dan aduk perlahan (jangan dikocok berbusa)."
        ]
      },
      {
        "heading": "2. Dosis Pengenceran (Wajib Diencerkan!)",
        "type": "table",
        "headers": [
          "Tujuan Penggunaan",
          "Rasio",
          "Takaran Biang / 1 L Air",
          "Frekuensi Semprot"
        ],
        "rows": [
          [
            "Pencegahan (Preventif)",
            "1 : 20",
            "50 ml Biang + 1 L Air",
            "1 kali seminggu"
          ],
          [
            "Serangan Ringan–Sedang (Kuratif)",
            "1 : 10",
            "100 ml Biang + 1 L Air",
            "2–3 kali seminggu selama 2 minggu berturut-turut"
          ]
        ]
      },
      {
        "heading": "3. Aturan Semprot, Uji Daun & Penyimpanan",
        "type": "list",
        "items": [
          "<strong>Waktu semprot:</strong> Pagi (<strong>06.00–08.00</strong>) atau sore (<strong>16.00–17.30</strong>) dengan mode kabut (<em>fine mist</em>). Jangan semprot siang terik (bisa membakar daun).",
          "<strong>Titik fokus:</strong> Bawah permukaan daun, pucuk muda, kuncup bunga, serta pangkal batang cabai. Pada Zinnia, hindari menyemprot mahkota bunga yang mekar penuh.",
          "<strong>Uji Toksisitas (Patch Test):</strong> Semprotkan larutan encer ke 2–3 daun bawah dan tunggu 24 jam. Jika daun aman tidak menguning/bercak, semprot ke seluruh tanaman.",
          "<strong>Masa simpan:</strong> Biang di kulkas tahan <strong>2–4 minggu</strong> (suhu ruang hanya 3–5 hari). Larutan yang sudah diencerkan harus habis dalam <strong>24 jam</strong>.",
          "<strong>Tip tambahan:</strong> Basmi semut &amp; gulma di sekitar pot karena semut melindungi kutu daun. Ampas saringan bawang putih bisa dibenamkan di tanah sebagai pengusir nematoda."
        ]
      }
    ]
  },
  {
    "id": "hama-tungau-thrips-keriting",
    "title": "Mengatasi Hama Tungau & Thrips (Penyebab Daun Cabai Keriting)",
    "sourceFile": "Catatan Kebun — Hama Tungau & Thrips Daun Keriting.txt",
    "category": "hama",
    "categoryLabel": "Hama, Penyakit & Ancaman",
    "icon": "🕷️",
    "summary": "Cara membedakan daun keriting ke atas akibat hama mikro Tungau & Thrips di teras panas, serta teknik penyemprotan balik daun yang efektif.",
    "tags": [
      "tungau",
      "thrips",
      "daun keriting",
      "keriting ke atas",
      "hama mikro",
      "balik daun",
      "bawang putih",
      "cabai"
    ],
    "sections": [
      {
        "heading": "1. Mengenali Serangan Tungau & Thrips pada Cabai",
        "type": "list",
        "items": [
          "<strong>Ciri khas daun keriting akibat hama:</strong> Daun pucuk muda mengeriting, mengeras kaku, dan <strong>melengkung ke atas seperti bentuk sendok/perahu</strong> (berbeda dengan kelebihan pupuk yang membuat daun melengkung ke bawah).",
          "<strong>Gejala di balik daun:</strong> Terdapat bercak keperakan mengilap (bekas hisapan Thrips) atau warna kecokelatan seperti karat tembaga di sisi bawah daun muda (bekas hisapan Tungau/Mites).",
          "<strong>Pemicu di teras lantai 2:</strong> Tungau dan Thrips sangat cepat berkembang biak saat cuaca panas terik dan kering."
        ]
      },
      {
        "heading": "2. Langkah Pengendalian Organik",
        "type": "steps",
        "items": [
          "<strong>Pangkas pucuk/daun yang sudah keriting parah:</strong> Gunting pucuk daun yang sudah rusak kaku (buang ke plastik sampah) agar merangsang tunas baru yang sehat.",
          "<strong>Semprot Pestisida Bawang Putih Dosis Serangan:</strong> Campurkan <strong>100 ml biang bawang putih + 1 L air (rasio 1:10)</strong> dan arahkan nozel semprotan dari bawah ke atas hingga membasahi <strong>sisi bawah/balik daun muda</strong>.",
          "<strong>Ulangi 2–3 kali seminggu pada sore hari:</strong> Semprot pada pukul 16.30–17.30 WIB selama 2 minggu berturut-turut untuk memutus siklus telur hingga nimfa tungau/thrips.",
          "<strong>Jaga kelembapan mikro sekitar pot:</strong> Pastikan penyiraman sore rutin tidak terlewat dan beri mulsa di permukaan pot agar suhu sekitar tanaman tidak terlalu kering."
        ]
      }
    ]
  },
  {
    "id": "hama-kutu-kebul-virus-kuning",
    "title": "Mengatasi Kutu Kebul (Whitefly) & Pencegahan Virus Kuning (Gemini)",
    "sourceFile": "Catatan Kebun — Kutu Kebul & Virus Kuning Gemini.txt",
    "category": "hama",
    "categoryLabel": "Hama, Penyakit & Ancaman",
    "icon": "🦟",
    "summary": "Cara membasmi kutu kebul putih kecil pembawa Virus Kuning / Keriting Bule khas dataran rendah panas memakai perangkap likat kuning & semprotan organik.",
    "tags": [
      "kutu kebul",
      "whitefly",
      "virus kuning",
      "virus gemini",
      "keriting bule",
      "perangkap kuning",
      "yellow sticky trap",
      "dataran rendah"
    ],
    "sections": [
      {
        "heading": "1. Bahaya Kutu Kebul & Virus Kuning di Dataran Rendah",
        "type": "list",
        "items": [
          "<strong>Ciri hama Kutu Kebul (<em>Bemisia tabaci</em>):</strong> Serangga putih berukuran sangat kecil (1–2 mm) yang bersembunyi di balik daun muda dan beterbangan seperti debu putih saat daun disentuh.",
          "<strong>Penular Virus Kuning (Gemini Virus):</strong> Kutu kebul aktif berkembang biak di suhu hangat dataran rendah Medan (28–34°C) dan membawa virus dari luar. Daun pucuk yang terinfeksi berubah kuning terang berpola mosaik hijau-kuning, mengecil kaku, dan kerdil.",
          "<strong>Prinsip utama:</strong> Virus tanaman tidak dapat disembuhkan dengan obat apa pun—kunci keselamatan kebun adalah <strong>menangkap dan membasmi kutu kebul sebelum sempat menghisap pucuk</strong>."
        ]
      },
      {
        "heading": "2. Langkah Pencegahan & Pengendalian di Teras Lantai 2",
        "type": "steps",
        "items": [
          "<strong>Pasang Perangkap Likat Kuning (<em>Yellow Sticky Trap</em>):</strong> Gantung 1–2 lembar plastik/kertas warna kuning terang yang diolesi sedikit minyak goreng atau lem perangkap di dekat pot. Kutu kebul sangat tertarik warna kuning dan akan menempel sebelum hinggap ke cabai.",
          "<strong>Semprot Rutin Bawang Putih + Sabun Cair ke Balik Daun:</strong> Semprotkan biang bawang putih (<strong>50 ml/L untuk cegah</strong>; <strong>100 ml/L untuk serangan</strong>) pada pagi/sore hari tepat ke sisi bawah daun.",
          "<strong>Hindari Pupuk Nitrogen Berlebih:</strong> Jangan memberikan POC terlalu pekat atau terlalu sering karena daun muda yang terlalu lunak berair sangat mengundang kutu kebul. Seimbangkan dengan Kalsium cangkang telur agar daun lebih liat.",
          "<strong>Isolasi Cepat Jika Ada Pohon Terinfeksi Virus:</strong> Jika satu pot menunjukkan gejala pucuk kuning mosaik parah, segera pisahkan jauh dari pot sehat (atau cabut jika tidak kunjung pulih) agar kutu kebul tidak menularkan virus ke pot lainnya."
        ]
      }
    ]
  },
  {
    "id": "hama-ulat-grayak-buah",
    "title": "Mengatasi Hama Ulat Grayak & Ulat Buah pada Cabai & Zinnia",
    "sourceFile": "Catatan Kebun — Hama Ulat Grayak & Ulat Buah.txt",
    "category": "hama",
    "categoryLabel": "Hama, Penyakit & Ancaman",
    "icon": "🐛",
    "summary": "Cara mengenali serangan ulat pemakan daun Zinnia & pelubang buah cabai, waktu berburu ulat paling efektif, serta racikan semprotan organik pedas.",
    "tags": [
      "ulat",
      "ulat grayak",
      "ulat buah",
      "daun berlubang",
      "buah berlubang",
      "cabai rawit",
      "bawang putih",
      "zinnia"
    ],
    "sections": [
      {
        "heading": "1. Mengenali Ciri Serangan Ulat pada Cabai & Zinnia",
        "type": "list",
        "items": [
          "<strong>Pada daun Zinnia &amp; Cabai:</strong> Muncul lubang-lubang besar tidak beraturan di tengah maupun pinggir daun, disertai butiran kotoran ulat berwarna hijau kehitaman di permukaan daun bawahnya.",
          "<strong>Pada buah cabai:</strong> Terdapat lubang kecil bulat pada kulit buah cabai muda/tua karena ulat masuk memakan biji dan daging buah di bagian dalam.",
          "<strong>Kebiasaan bersembunyi:</strong> Ulat aktif makan pada malam hingga pagi hari, lalu bersembunyi di balik daun bawah, di dalam gulungan daun, atau di bawah mulsa saat siang terik."
        ]
      },
      {
        "heading": "2. Langkah Pengendalian Aman di Teras Lantai 2",
        "type": "steps",
        "items": [
          "<strong>Ambil Manual pada Pagi / Malam Hari (Paling Cepat):</strong> Periksa sisi bawah daun yang berlubang dan lipatan pucuk pada pagi hari (06.30–08.00) atau malam memakai senter, lalu buang ulat secara manual.",
          "<strong>Petik Buah Cabai yang Sudah Berlubang:</strong> Segera petik dan buang buah cabai yang berlubang ulat ke plastik sampah agar ulat di dalamnya tidak berpindah ke buah sehat lainnya.",
          "<strong>Semprot Pestisida Bawang Putih + Ekstrak Cabai Rawit:</strong> Tambahkan <strong>3–5 buah cabai rawit halus</strong> saat membuat biang bawang putih, lalu semprotkan dosis serangan (<strong>100 ml biang / 1 L air</strong>) ke seluruh daun pada sore hari. Rasa pedas dan aroma sulfur membuat ulat berhenti makan."
        ]
      }
    ]
  },
  {
    "id": "hama-lalat-buah-cabai",
    "title": "Mengatasi Hama Lalat Buah pada Cabai Pot",
    "sourceFile": "Catatan Kebun — Hama Lalat Buah Cabai.txt",
    "category": "hama",
    "categoryLabel": "Hama, Penyakit & Ancaman",
    "icon": "🪰",
    "summary": "Ciri buah cabai terserang lalat buah (menguning prematur & berbelatung), sanitasi wajib, dan cara membuat perangkap botol atraktan sederhana.",
    "tags": [
      "lalat buah",
      "belatung cabai",
      "buah rontok",
      "buah kuning",
      "perangkap botol",
      "minyak kayu putih",
      "cabai"
    ],
    "sections": [
      {
        "heading": "1. Mengenali Serangan Lalat Buah pada Cabai",
        "type": "list",
        "items": [
          "<strong>Ciri awal:</strong> Muncul titik bekas tusukan kecil seperti jarum pada kulit buah cabai yang mulai membesar.",
          "<strong>Ciri lanjutan:</strong> Buah cabai menguning/memerah secara prematur (tidak merata), bagian tengah terasa lunak berair bila ditekan, dan gugur rontok berisi belatung putih kecil di dalamnya.",
          "<strong>Waktu rawan:</strong> Serangan meningkat pada musim peralihan atau saat kelembapan udara tinggi."
        ]
      },
      {
        "heading": "2. Langkah Pengendalian & Perangkap Sederhana",
        "type": "steps",
        "items": [
          "<strong>Sanitasi Ketat Buah Terserang (Wajib):</strong> Segera petik buah yang menguning lunak dan pungut buah yang jatuh ke pot. Masukkan ke plastik sampah yang diikat rapat (<strong>pantang dimasukkan ke ember kompos</strong> karena belatung akan menjadi kepompong dan berkembang biak lagi).",
          "<strong>Buat Perangkap Botol Bekas:</strong> Ambil botol air mineral bekas, buat 2–3 lubang kecil (Ø 0,5 cm) di dinding tengah botol, isi dasar botol dengan <strong>air + sedikit sabun cair</strong>, lalu gantungkan kapas yang ditetesi <strong>minyak kayu putih / aroma buah</strong> di bagian dalam atas botol untuk menjebak lalat buah jantan.",
          "<strong>Semprot Pencegahan Bawang Putih:</strong> Semprot larutan bawang putih (<strong>50 ml biang / 1 L air</strong>) seminggu sekali pada pagi hari agar aroma menyengat bawang menyamarkan bau buah cabai."
        ]
      }
    ]
  },
  {
    "id": "penyakit-patek-antraknosa",
    "title": "Mengatasi Penyakit Patek / Antraknosa (Bercak Busuk Buah Cabai)",
    "sourceFile": "Catatan Kebun — Penyakit Patek Antraknosa Cabai.txt",
    "category": "hama",
    "categoryLabel": "Hama, Penyakit & Ancaman",
    "icon": "🦠",
    "summary": "Cara mengenali dan menghentikan penyebaran jamur Antraknosa/Patek (bercak cekung hitam/oranye pada buah cabai) saat musim hujan lembap.",
    "tags": [
      "patek",
      "antraknosa",
      "bercak buah",
      "busuk buah cabai",
      "jamur buah",
      "musim hujan",
      "colletotrichum"
    ],
    "sections": [
      {
        "heading": "1. Mengenali Ciri Penyakit Patek (Antraknosa)",
        "type": "list",
        "items": [
          "<strong>Ciri khas pada kulit buah:</strong> Muncul bercak kecil berair yang cepat melebar membentuk lingkaran cekung berwarna <strong>cokelat kehitaman dengan titik-titik spora oranye/merah muda</strong> di bagian tengahnya.",
          "<strong>Beda patek vs busuk ujung buah:</strong> Busuk ujung buah (kekurangan kalsium) selalu dimulai tepat dari ujung runcing buah cabai dan kering/lembek polos, sedangkan <strong>patek bisa muncul di bagian samping/tengah tubuh buah</strong> dengan lingkaran cekung berspora.",
          "<strong>Penyebab utama:</strong> Infeksi jamur <em>Colletotrichum</em> yang menyebar sangat cepat lewat percikan air hujan dan kelembapan tinggi."
        ]
      },
      {
        "heading": "2. Langkah Penanganan & Pencegahan Penularan",
        "type": "steps",
        "items": [
          "<strong>Petik &amp; Musnahkan Buah Berbercak Segera:</strong> Begitu melihat 1 buah memiliki bercak cekung patek, segera gunting dan buang ke plastik sampah tertutup agar spora tidak menular ke buah di sebelahnya.",
          "<strong>Pangkas Daun Rimbun &amp; Beri Jarak Pot:</strong> Lakukan pruning daun bagian dalam dan bawah agar angin dan sinar matahari menembus ke sela-sela buah sehingga kulit buah cepat kering.",
          "<strong>Siram Hanya ke Media Tanah:</strong> Jangan pernah menyiram air mengenai buah dan daun cabai, terutama pada sore hari.",
          "<strong>Semprot Pencegahan Baking Soda / Bawang Putih:</strong> Semprotkan larutan <strong>1 sdt baking soda + ½ sdt sabun cair dalam 1 L air</strong> (atau biang bawang putih 100 ml/L) pada pagi hari cerah untuk menekan perkecambahan spora jamur."
        ]
      }
    ]
  },
  {
    "id": "jamur-embun-tepung",
    "title": "Cara Pencegahan & Mengatasi Jamur Putih Tepung pada Daun (Powdery Mildew)",
    "sourceFile": "Catatan Kebun — Pencegahan Jamur Putih Tepung pada Daun.txt",
    "category": "hama",
    "categoryLabel": "Hama & Benih",
    "icon": "🍄",
    "summary": "Panduan mencegah dan membasmi bercak putih seperti bedak tepung pada daun Zinnia & Cabai menggunakan racikan baking soda, susu, atau bawang putih.",
    "tags": [
      "jamur putih",
      "jamur tepung",
      "embun tepung",
      "powdery mildew",
      "daun putih",
      "bedak putih",
      "baking soda",
      "soda kue",
      "susu cair",
      "zinnia",
      "cabai",
      "sirkulasi udara"
    ],
    "sections": [
      {
        "heading": "1. Mengenali Gejala Awal & Penyebab di Teras Lantai 2",
        "type": "list",
        "items": [
          "<strong>Ciri khas:</strong> Muncul bercak-bercak putih keabu-abuan seperti taburan bedak/tepung halus di permukaan atas maupun bawah daun (paling sering menyerang daun tua <strong>Zinnia</strong> yang rimbun dan daun bagian dalam <strong>Cabai</strong>).",
          "<strong>Dampak jika dibiarkan:</strong> Daun menguning, mengering mengeriting, fotosintesis terhambat, dan spora jamur cepat menyebar lewat angin ke seluruh daun.",
          "<strong>Pemicu utama:</strong> Kelembapan udara tinggi setelah hujan, daun dibiarkan basah saat sore/malam hari, tajuk terlalu rimbun (kurang sirkulasi udara), dan posisi pot terlalu teduh."
        ]
      },
      {
        "heading": "2. Langkah Pencegahan Rutin (Agar Jamur Tidak Muncul)",
        "type": "steps",
        "items": [
          "<strong>Siram Hanya ke Media Tanah (Jangan Siram Daun di Sore Hari):</strong> Siram air langsung ke tanah di pangkal pot. Hindari membasahi daun di sore/malam hari karena spora embun tepung aktif berkecambah pada permukaan daun yang lembap semalaman.",
          "<strong>Rempel Daun Tua &amp; Rimbun Bagian Bawah/Dalam:</strong> Rutin pangkas daun tua bagian bawah atau daun yang saling bertumpuk rapat (terutama pada Zinnia &amp; Cabai hasil potong pucuk) agar angin dan cahaya matahari menembus sela-sela batang.",
          "<strong>Beri Jarak Antar-Pot &amp; Sinar Matahari Cukup:</strong> Jangan menempelkan pot terlalu berdempetan dan pastikan tanaman mendapat sinar matahari pagi langsung minimal 4–6 jam.",
          "<strong>Semprot Pencegahan 1x Seminggu:</strong> Semprotkan pestisida organik bawang putih dosis pencegahan (<strong>50 ml biang / 1 L air</strong>) pada pagi hari (06.30–08.00) ke permukaan atas dan bawah daun."
        ]
      },
      {
        "heading": "3. Racikan Alami Pengendali Jamur Putih Tepung (Jika Sudah Muncul)",
        "type": "table",
        "headers": [
          "Jenis Racikan",
          "Takaran per 1 Liter Air",
          "Cara Pakai & Catatan"
        ],
        "rows": [
          [
            "Larutan Baking Soda (Soda Kue) — Paling Efektif",
            "<strong>1 sdt (5 g)</strong> baking soda + <strong>1/2 sdt</strong> sabun cuci piring cair (perekat) + 1 L air bersih",
            "Mengubah pH permukaan daun menjadi basa sehingga spora jamur mati. Semprot pagi hari (06.30–08.00) 2x seminggu; <strong>lakukan patch test</strong> pada 2 daun dulu."
          ],
          [
            "Larutan Susu Cair Tawar (UHT Plain)",
            "<strong>100–150 ml</strong> susu cair tawar + <strong>850–900 ml</strong> air bersih (rasio 1 : 7)",
            "Protein susu bereaksi dengan sinar matahari pagi membentuk antiseptik alami. Semprot pagi hari sebelum matahari terik."
          ],
          [
            "Pestisida Bawang Putih (Dosis Serangan)",
            "<strong>100 ml</strong> biang bawang putih + <strong>1 L</strong> air bersih (rasio 1 : 10)",
            "Kandungan sulfur &amp; alisin menghambat penyebaran spora jamur sekaligus mengusir kutu daun."
          ]
        ]
      },
      {
        "heading": "4. Tindakan Wajib Saat Menemukan Daun Berjamur",
        "type": "list",
        "items": [
          "<strong>Pangkas daun yang sudah tertutup tepung &gt;30%:</strong> Gunting daun yang sudah putih parah, masukkan langsung ke plastik sampah (<strong>jangan dimasukkan ke ember kompos</strong> agar spora jamur tidak menyebar).",
          "<strong>Sterilkan gunting setelah memangkas:</strong> Usap bilah gunting dengan <strong>Alkohol 70%</strong> sebelum dipakai ke pohon lain supaya spora jamur tidak menular lewat alat."
        ]
      }
    ]
  },
  {
    "id": "penyakit-busuk-akar-phytophthora",
    "title": "Mengatasi Busuk Akar & Pangkal Batang (Phytophthora) Saat Hujan",
    "sourceFile": "Catatan Kebun — Busuk Akar & Pangkal Batang Phytophthora.txt",
    "category": "hama",
    "categoryLabel": "Hama, Penyakit & Ancaman",
    "icon": "⛈️",
    "summary": "Antisipasi hujan lebat dataran rendah yang memicu media pot jenuh air, pangkal batang menghitam, dan pembusukan akar Phytophthora.",
    "tags": [
      "busuk akar",
      "busuk pangkal batang",
      "phytophthora",
      "hujan lebat",
      "media becek",
      "air menggenang",
      "dataran rendah"
    ],
    "sections": [
      {
        "heading": "1. Mengenali Gejala Busuk Akar & Pangkal Batang",
        "type": "list",
        "items": [
          "<strong>Pemicu khas dataran rendah Medan:</strong> Hujan lebat disertai angin sering menampar masuk ke teras lantai 2. Ketika media pot basah kuyup berhari-hari dalam suhu udara yang tetap hangat (26–30°C), jamur tanah <em>Phytophthora</em> aktif menyerang akar dan leher batang.",
          "<strong>Gejala pada tanaman:</strong> Kulit pangkal batang tepat di atas permukaan tanah berubah <strong>cokelat gelap/kehitaman dan agak menyempit</strong>, diikuti daun yang mendadak layu terkulai pada pagi hari meskipun tanah pot masih basah."
        ]
      },
      {
        "heading": "2. Langkah Pencegahan & Penyelamatan Pot",
        "type": "steps",
        "items": [
          "<strong>Cek Tanah Sebelum Menyiram Sore:</strong> Jika teras tertampias hujan, tusuk jari sedalam 2–3 cm ke media tanam. Apabila tanah masih lembap basah, <strong>lewati jadwal siram sore hari itu</strong>.",
          "<strong>Pastikan Drainase Bawah Lancar &amp; Manfaatkan Cacing Tanah:</strong> Pastikan lubang bawah pot tidak tersumbat. Keberadaan terowongan cacing tanah dan campuran sekam bakar menjaga kelebihan air hujan langsung mengalir keluar.",
          "<strong>Buka Sirkulasi Pangkal Batang:</strong> Jika pangkal batang tampak terlalu lembap, singkirkan sementara mulsa yang menempel langsung ke batang, rempel daun paling bawah, dan geser pot ke titik yang paling banyak mendapat angin &amp; sinar matahari pagi."
        ]
      }
    ]
  },
  {
    "id": "penyakit-layu-fusarium-bakteri",
    "title": "Membedakan & Mencegah Penyakit Layu Fusarium vs Layu Bakteri pada Cabai",
    "sourceFile": "Catatan Kebun — Layu Fusarium vs Layu Bakteri Cabai.txt",
    "category": "hama",
    "categoryLabel": "Hama, Penyakit & Ancaman",
    "icon": "🥀",
    "summary": "Cara membedakan layu akibat kurang air, Layu Fusarium (jamur), dan Layu Bakteri (Ralstonia), serta aturan sterilisasi tanah bekas pot sakit.",
    "tags": [
      "layu fusarium",
      "layu bakteri",
      "ralstonia",
      "tanaman layu",
      "penyakit layu",
      "sterilisasi tanah",
      "cabai layu"
    ],
    "sections": [
      {
        "heading": "1. Tabel Perbedaan Jenis Layu pada Pohon Cabai",
        "type": "table",
        "headers": [
          "Jenis Layu",
          "Ciri Khas Gejala di Pot",
          "Status & Penanganan"
        ],
        "rows": [
          [
            "Layu Fisiologis (Kurang Air / Panas Siang)",
            "Daun terkulai saat siang terik (11.00–15.00), tetapi <strong>kembali segar tegak pada sore/malam hari</strong>.",
            "<strong>Normal / Aman.</strong> Cukup siram rutin pada sore hari sesuai takaran pot."
          ],
          [
            "Layu Fusarium (Jamur Tanah)",
            "Dimulai dari <strong>daun-daun bawah yang menguning</strong> lalu merambat ke atas; tanaman layu siang dan perlahan layu permanen.",
            "Pisahkan pot sakit; kurangi penyiraman berlebih; pastikan media poros &amp; kaya kompos matang."
          ],
          [
            "Layu Bakteri (<em>Ralstonia</em>)",
            "Seluruh daun (termasuk pucuk hijau) <strong>mendadak layu terkulai serentak dalam 1–2 hari tanpa menguning lebih dulu</strong>, padahal tanah basah.",
            "Cabut pohon sakit agar tidak menular lewat percikan air ke pot di sebelahnya."
          ]
        ]
      },
      {
        "heading": "2. Aturan Wajib Terhadap Media Tanah Bekas Pohon Layu",
        "type": "list",
        "items": [
          "<strong>Jangan langsung dipakai menanam cabai baru:</strong> Spora jamur Fusarium dan bakteri layu dapat bertahan lama di dalam tanah pot yang lembap.",
          "<strong>Sterilisasi sebelum dipakai ulang:</strong> Keluarkan tanah bekas pot sakit, jemur terhampar di bawah terik matahari langsung selama <strong>4–5 hari hingga kering berdebu</strong> (atau siram air mendidih), lalu campur ulang dengan kompos baru dan sekam bakar sebelum dipakai kembali."
        ]
      }
    ]
  },
  {
    "id": "masalah-bunga-cabai-rontok",
    "title": "Mengatasi Kuncup & Bunga Cabai Rontok Sebelum Jadi Buah",
    "sourceFile": "Catatan Kebun — Mengatasi Bunga Cabai Rontok.txt",
    "category": "hama",
    "categoryLabel": "Hama, Penyakit & Ancaman",
    "icon": "🌸",
    "summary": "Penyebab utama kuncup dan bunga cabai berguguran di teras lantai 2 Medan (stres air, suhu >34°C, kurang Kalium/Fosfor) serta langkah mengatasinya.",
    "tags": [
      "bunga rontok",
      "kuncup rontok",
      "bunga gugur",
      "kalium",
      "fosfor",
      "poc 2 generatif",
      "cabai"
    ],
    "sections": [
      {
        "heading": "1. Penyebab Umum Bunga Cabai Rontok di Teras Lantai 2",
        "type": "list",
        "items": [
          "<strong>Fluktuasi kelembapan media (telat siram sore):</strong> Ketika media pot sempat mengering kerontang akibat terik dataran rendah, pohon cabai otomatis menggugurkan bunga untuk menghemat air.",
          "<strong>Gelombang panas tengah hari (&gt;34°C):</strong> Pantulan panas atap seng dan lantai beton membuat serbuk sari mengering sebelum sempat membuahi putik bunga.",
          "<strong>Kekurangan Kalium (K), Fosfor (P), &amp; Kalsium (Ca):</strong> Nutrisi yang terlalu berat ke Nitrogen membuat tanaman hanya menumbuhkan daun, sementara tangkai bunga rapuh dan mudah lepas."
        ]
      },
      {
        "heading": "2. Solusi Praktis Agar Bunga Melekat Jadi Buah",
        "type": "steps",
        "items": [
          "<strong>Disiplin Jadwal Siram Sore:</strong> Siram rutin setiap sore pukul 16.30–17.30 WIB (Pot Besar: 1.500–1.800 ml; Pot Sedang: 700–900 ml) dan pasang mulsa sekam 1–2 cm agar kelembapan tanah stabil sepanjang siang.",
          "<strong>Rutin Kocor POC 2 Fase Generatif:</strong> Berikan larutan <strong>POC 2 dosis 3 sdm (45 ml) / 1 L air</strong> tiap <strong>7–10 hari sekali pada pagi hari</strong>. Kandungan Kalium &amp; Fosfor dari kulit pisang + tauge memperkuat tangkai bunga.",
          "<strong>Lengkapi Kalsium Bulanan:</strong> Pastikan taburan <strong>tepung cangkang telur halus</strong> (Pot Besar: 2 sdm; Pot Sedang: 1 sdm) diberikan rutin 1 bulan sekali."
        ]
      }
    ]
  },
  {
    "id": "masalah-busuk-ujung-buah",
    "title": "Mengatasi Busuk Ujung Buah Cabai (Blossom End Rot)",
    "sourceFile": "Catatan Kebun — Busuk Ujung Buah Cabai Blossom End Rot.txt",
    "category": "hama",
    "categoryLabel": "Hama, Penyakit & Ancaman",
    "icon": "🫑",
    "summary": "Cara mengenali bercak hitam/cokelat lembek di ujung bawah buah cabai akibat defisiensi Kalsium & penguapan tinggi, serta langkah pemulihannya.",
    "tags": [
      "busuk ujung buah",
      "blossom end rot",
      "ujung cabai hitam",
      "kekurangan kalsium",
      "cangkang telur",
      "cabai"
    ],
    "sections": [
      {
        "heading": "1. Mengenali Gejala Busuk Ujung Buah (Blossom End Rot)",
        "type": "list",
        "items": [
          "<strong>Ciri khas:</strong> Bagian ujung bawah buah cabai yang sedang membesar berubah warna menjadi cokelat keabu-abuan lalu menghitam dan mengempis.",
          "<strong>Bukan penyakit menular:</strong> Kondisi ini bukan disebabkan jamur atau bakteri menular, melainkan <strong>gangguan fisiologis akibat jaringan ujung buah kekurangan Kalsium (Ca)</strong>.",
          "<strong>Mengapa terjadi meski tanah sudah diberi cangkang telur?</strong> Kalsium diangkut oleh aliran air dari akar ke ujung buah. Jika tanaman sempat kehabisan air pada siang terik, aliran kalsium ke ujung buah terputus."
        ]
      },
      {
        "heading": "2. Langkah Penanganan & Pencegahan",
        "type": "steps",
        "items": [
          "<strong>Petik &amp; Buang Buah yang Sudah Menghitam:</strong> Buah yang ujungnya sudah busuk tidak dapat pulih kembali—segera petik agar nutrisi dialihkan ke buah sehat lainnya.",
          "<strong>Aplikasikan Tepung Cangkang Telur Sangat Halus:</strong> Taburkan tepung cangkang telur halus (Pot Besar: 2 sdm; Pot Sedang: 1 sdm) dan aduk ke kedalaman 2–3 cm tanah pinggir pot.",
          "<strong>Stabilkan Kelembapan Media:</strong> Pertahankan penyiraman sore yang teratur dan lapisan mulsa permukaan supaya akar terus menyuplai kalsium secara lancar ke seluruh buah."
        ]
      }
    ]
  },
  {
    "id": "ancaman-heat-stress-layu-siang",
    "title": "Ancaman Dataran Rendah: Heat Stress (Stres Panas) & Daun Layu Siang",
    "sourceFile": "Catatan Kebun — Ancaman Dataran Rendah Heat Stress.txt",
    "category": "hama",
    "categoryLabel": "Hama, Penyakit & Ancaman",
    "icon": "🔥",
    "summary": "Mengatasi suhu siang dataran rendah Medan (32–35°C) dan pantulan panas atap seng/beton yang membuat daun menggulung layu siang serta akar kepanasan.",
    "tags": [
      "dataran rendah",
      "heat stress",
      "stres panas",
      "daun layu siang",
      "atap seng",
      "lantai beton",
      "medan",
      "mulsa",
      "root shock"
    ],
    "sections": [
      {
        "heading": "1. Karakter Iklim Panas Teras Lantai 2 Medan",
        "type": "list",
        "items": [
          "<strong>Suhu mikro lebih tinggi 2–4°C:</strong> Suhu siang dataran rendah Medan berkisar <strong>32–35°C</strong>. Di teras lantai 2, radiasi panas dari <strong>atap seng</strong> dan pantulan <strong>lantai beton</strong> membuat dinding pot plastik cepat memanas dan media tanam menyusut kering.",
          "<strong>Gejala Heat Stress:</strong> Daun menggulung ke atas seperti perahu pada pukul 11.00–15.00 untuk mengurangi penguapan, dan tampak terkulai lesu saat puncak terik."
        ]
      },
      {
        "heading": "2. Strategi Melindungi Pot & Akar dari Gelombang Panas",
        "type": "steps",
        "items": [
          "<strong>Pasang Mulsa Permukaan (1–2 cm):</strong> Tutup permukaan tanah pot dengan sekam kasar atau sabut kelapa (sisakan jarak 3 cm dari batang) untuk menahan penguapan air dan menjaga tanah tetap sejuk.",
          "<strong>Beri Alas / Ganjalan di Bawah Pot:</strong> Letakkan tatakan pot atau potongan kayu tipis di bawah pot agar dasar pot tidak menempel langsung ke lantai beton yang membara saat siang.",
          "<strong>Pantang Menyiram Air Dingin di Tengah Terik (12.00–14.00 WIB):</strong> Menyiram air saat pot sedang panas membara menciptakan uap panas di dalam media yang justru merebus akar (<em>root shock</em>). Jika daun layu siang namun segar kembali pukul 16.30, cukup siram pada jadwal sore seperti biasa."
        ]
      }
    ]
  },
  {
    "id": "ancaman-sunscald-buah-terbakar",
    "title": "Ancaman Dataran Rendah: Sunscald (Buah Cabai Terbakar Matahari)",
    "sourceFile": "Catatan Kebun — Ancaman Dataran Rendah Sunscald Buah Cabai.txt",
    "category": "hama",
    "categoryLabel": "Hama, Penyakit & Ancaman",
    "icon": "☀️",
    "summary": "Cara mengenali bercak putih tipis seperti kertas kering pada kulit buah cabai akibat sengatan matahari langsung (sunscald) dan cara melindunginya.",
    "tags": [
      "dataran rendah",
      "sunscald",
      "buah terbakar",
      "bercak putih buah",
      "matahari terik",
      "kanopi daun",
      "cabai"
    ],
    "sections": [
      {
        "heading": "1. Mengenali Gejala Sunscald pada Buah Cabai",
        "type": "list",
        "items": [
          "<strong>Ciri khas sunscald:</strong> Muncul bercak lebar berwarna <strong>putih pucat atau krem tipis kering seperti kertas</strong> pada satu sisi tubuh buah cabai yang menghadap arah datangnya sinar matahari langsung.",
          "<strong>Kapan paling sering terjadi:</strong> Terutama pada bulan <strong>Oktober–Maret</strong> ketika pot digeser ke bibir teras Selatan yang mendapat sinar matahari penuh berjam-jam, sementara buah cabai terbuka tanpa naungan daun.",
          "<strong>Dampak lanjutan:</strong> Jaringan kulit yang terbakar matahari menjadi rapuh dan mudah ditumbuhi jamur pembusuk sekunder."
        ]
      },
      {
        "heading": "2. Cara Mencegah Sunscald Tanpa Mengurangi Cahaya",
        "type": "list",
        "items": [
          "<strong>Jangan merempel daun pelindung bagian atas tajuk:</strong> Saat melakukan pruning daun cabai, hanya pangkas daun tua bagian bawah dan daun dalam yang bertumpuk—<strong>pertahankan kanopi daun sehat di bagian atas</strong> sebagai payung alami bagi buah cabai yang menggantung di bawahnya.",
          "<strong>Putar posisi pot secara berkala (tiap 1–2 minggu):</strong> Memutar arah pot secara bertahap membantu distribusi cahaya lebih merata dan mencegah satu sisi buah terus-menerus terpanggang terik sore."
        ]
      }
    ]
  },
  {
    "id": "anti-kucing-sedotan",
    "title": "Cara Mencegah Pot Dijadikan Kotoran Kucing (Pakai Pipet/Sedotan Gunting)",
    "sourceFile": "Catatan Kebun — Anti Kucing Pipet & Sedotan Gunting.txt",
    "category": "hama",
    "categoryLabel": "Hama & Benih",
    "icon": "🐱",
    "summary": "Teknik memotong miring/meruncing pipet atau sedotan es bekas dan menancapkannya rapat di pot agar kucing tidak buang air atau mengais tanah.",
    "tags": [
      "kucing",
      "anak kucing",
      "kotoran kucing",
      "kencing kucing",
      "pipet",
      "sedotan",
      "sedotan es",
      "gunting",
      "anti kucing",
      "flushing",
      "bilas pot"
    ],
    "sections": [
      {
        "heading": "1. Cara Menyiapkan Pipet / Sedotan Es Gunting",
        "type": "steps",
        "items": [
          "<strong>Pilih Jenis Pipet / Sedotan Kaku:</strong> Gunakan pipet/sedotan es tebal (seperti sedotan boba, pop ice, atau sedotan gelas plastik) agar tidak mudah meleyot saat kena angin atau terdorong kaki kucing.",
          "<strong>Potong Panjang ±12–15 cm &amp; Gunting Miring:</strong> Potong sedotan jadi ukuran 12–15 cm, lalu gunting bagian ujung atasnya secara <strong>miring menyudut</strong> (agak runcing/bergerigi) sehingga terasa tidak nyaman bagi telapak kaki dan pantat kucing saat mencoba jongkok.",
          "<strong>Atur Tingkat Ketajaman Aman:</strong> Buat cukup runcing untuk memberi efek jera saat terinjak pelan, namun hindari ujung seperti jarum tipis agar tidak membahayakan mata jika anak kucing melompat."
        ]
      },
      {
        "heading": "2. Pola Pemasangan di Pot (Aman dari Akar)",
        "type": "steps",
        "items": [
          "<strong>Siram Tanah Terlebih Dahulu:</strong> Basahi media tanam hingga lembap gembur supaya sedotan masuk mulus tanpa memutus serabut akar halus.",
          "<strong>Sisakan Zona Aman Batang (5–7 cm):</strong> Kosongkan lingkaran selebar 5–7 cm di sekitar pangkal batang utama cabai/zinnia agar akar pokok tidak terganggu.",
          "<strong>Tancapkan Rapat Berjarak 3–4 cm:</strong> Dorong bagian bawah sedotan sedalam <strong>3–4 cm</strong> ke dalam tanah dengan jarak antar-sedotan sekitar <strong>3–4 cm</strong> sampai menutup seluruh permukaan media. Jika terasa mentok akar besar, geser 1–2 cm ke sebelahnya.",
          "<strong>Condongkan Barisan Pinggir ke Arah Bibir Pot:</strong> Tancapkan deretan sedotan paling luar agak miring ke arah dinding pot agar kucing tidak bisa menyelinap masuk dari sisi samping."
        ]
      },
      {
        "heading": "3. Penanganan Darurat Jika Pot Terlanjur Dikencingi / Ada Kotoran",
        "type": "list",
        "items": [
          "<strong>Buang kotoran &amp; lapisan tanah atas:</strong> Segera angkat kotoran kucing beserta <strong>2–3 cm tanah di sekitarnya</strong> lalu buang ke tempat sampah (jangan dikubur di pot karena mengandung bakteri/parasit dan amonia tinggi).",
          "<strong>Bilas media tanam (*Flushing*):</strong> Siram pot dengan air bersih melimpah (<strong>2–3 kali lipat</strong> takaran siram harian) sampai air mengalir deras keluar dari lubang bawah pot untuk membuang sisa amonia dan garam urine.",
          "<strong>Hilangkan bau &amp; tunda pupuk:</strong> Lap pinggiran luar pot dengan air sabun atau perasan jeruk/lemon agar kucing tidak mencium bau lamanya, dan tunda pemberian POC selama 1–2 minggu."
        ]
      }
    ]
  },
  {
    "id": "penyerbukan-zinnia",
    "title": "Penyerbukan Buatan & Panen Biji Zinnia (Kantung Organza)",
    "sourceFile": "Panduan Penyerbukan Buatan & Panen Biji Zinnia.pdf",
    "category": "hama",
    "categoryLabel": "Hama & Benih",
    "icon": "🌸",
    "summary": "Teknik hand pollination Zinnia pukul 07.00–10.00 WIB menggunakan kantung organza, pinset/kuas, hingga panen biji 3–5 minggu.",
    "tags": [
      "zinnia",
      "penyerbukan",
      "polinasi",
      "biji",
      "organza",
      "bunga tepi",
      "bunga tabung",
      "hibrida",
      "panen biji"
    ],
    "sections": [
      {
        "heading": "1. Anatomi Bunga Majemuk Zinnia",
        "type": "list",
        "items": [
          "<strong>Bunga Tepi / Pita (Ray Florets):</strong> Berada di lingkaran luar (kelopak). Hanya memiliki organ <strong>Betina</strong> (putik/stigma bercabang huruf V). Menghasilkan biji pipih berujung agak runcing.",
          "<strong>Bunga Tabung / Cakram (Disc Florets):</strong> Berada di cakram tengah warna kuning/emas. Bersifat <strong>Biseksual</strong> (punya benang sari &amp; putik). Menghasilkan biji ramping memanjang."
        ]
      },
      {
        "heading": "2. Prosedur Penyerbukan Manual (Pukul 07.00–10.00 WIB)",
        "type": "steps",
        "items": [
          "<strong>Isolasi Kuncup Induk Betina:</strong> Sebelum kuncup bunga mekar penuh, bungkus dengan <strong>kantung organza</strong> (10×15 cm / 15×20 cm) dan serut talinya agar tidak didahului lebah/angin.",
          "<strong>Cek Kesiapan Induk:</strong> Pastikan putik bunga tepi Induk Betina sudah membuka membentuk huruf <strong>'V'</strong>, dan bunga tabung Induk Jantan mengeluarkan serbuk sari kuning terang.",
          "<strong>Proses Polinasi:</strong> Cabut satu bunga tabung penuh serbuk sari dari Induk Jantan memakai <strong>pinset runcing</strong> (atau sapu dengan kuas kecil nomor 0/00), lalu usapkan butiran serbuk sari kuning ke seluruh ujung putik 'V' Induk Betina.",
          "<strong>Proteksi &amp; Label:</strong> Bungkus kembali Induk Betina dengan kantung organza dan pasang label tahan air bertuliskan nama/warna <em>Induk Betina × Induk Jantan</em> beserta tanggal persilangan."
        ]
      },
      {
        "heading": "3. Pematangan & Panen Biji (3–5 Minggu)",
        "type": "list",
        "items": [
          "<strong>Masa matang:</strong> Biarkan bunga tetap terbungkus kantung organza di pohon selama <strong>3–5 minggu</strong> hingga mengering alami (kantung menahan biji agar tidak rontok ke tanah).",
          "<strong>Ciri siap panen:</strong> Kepala bunga berubah cokelat penuh dan kaku, kelopak layu kering, serta tangkai tepat di bawah kepala bunga berwarna cokelat kering.",
          "<strong>Cara panen:</strong> Gunting tangkai sekitar 5 cm di bawah kelopak, bawa masuk ke ruangan baru buka kantung organza untuk memisahkan biji kering."
        ]
      }
    ]
  },
  {
    "id": "menyemai-benih-cabai",
    "title": "Panduan Lengkap Menyemai Benih Cabai (7–14 Hari Berkecambah)",
    "sourceFile": "Catatan Kebun — Panduan Menyemai Benih Cabai.txt",
    "category": "hama",
    "categoryLabel": "Hama, Penyakit & Ancaman",
    "icon": "🌱",
    "summary": "Cara menyemai benih cabai agar cepat berkecambah: sterilisasi media 1:1:1, rendam air hangat kuku 3–4 jam, inkubasi teduh 7–14 hari, & pindah tanam sore.",
    "tags": [
      "semai cabai",
      "benih cabai",
      "berkecambah",
      "pindah tanam cabai",
      "rendam benih",
      "media semai",
      "cabai"
    ],
    "sections": [
      {
        "heading": "1. Persiapan Media Semai Steril untuk Cabai",
        "type": "list",
        "items": [
          "<strong>Komposisi media semai:</strong> Campurkan tanah gembur : kompos matang : sekam bakar dengan rasio <strong>1 : 1 : 1</strong> (atau cocopeat halus : sekam bakar 1 : 1).",
          "<strong>Sterilisasi media:</strong> Siram media semai dengan air mendidih lalu biarkan dingin sebelum tanam untuk membunuh spora jamur penyebab rebah kecambah (<em>damping-off</em>)."
        ]
      },
      {
        "heading": "2. Langkah Menyemai Benih Cabai (Step-by-Step)",
        "type": "steps",
        "items": [
          "<strong>Rendam Benih (3–4 Jam):</strong> Rendam benih cabai dalam air hangat kuku (±40–45°C) selama <strong>3–4 jam</strong> untuk melunakkan kulit biji. Pilih biji yang tenggelam.",
          "<strong>Tanam Kedalaman 0,5–1 cm:</strong> Buat lubang tanam dangkal sedalam 0,5–1 cm, masukkan 1–2 biji per lubang, lalu tutup tipis dengan media halus.",
          "<strong>Inkubasi Lembap Teduh (7–14 Hari):</strong> Semprot kabut air halus (<em>fine mist</em>), tutup wadah semai dengan plastik/kertas koran, dan simpan di tempat teduh selama <strong>7–14 hari</strong> hingga tunas putih/hijau muncul.",
          "<strong>Kenalkan Matahari Pagi Bertahap:</strong> Begitu kecambah muncul, buka penutup dan jemur di bawah sinar matahari pagi (07.00–10.00 WIB) agar batang bibit kokoh tidak kurus tinggi (etiolasi).",
          "<strong>Pindah Tanam (Usia 3–4 Minggu):</strong> Pindahkan bibit ke pot permanen pada <strong>sore hari</strong> setelah memiliki <strong>4–5 helai daun sejati</strong>."
        ]
      }
    ]
  },
  {
    "id": "menyemai-benih-zinnia",
    "title": "Panduan Lengkap Menyemai Benih Bunga Zinnia (3–5 Hari Berkecambah)",
    "sourceFile": "Catatan Kebun — Panduan Menyemai Benih Zinnia.txt",
    "category": "hama",
    "categoryLabel": "Hama, Penyakit & Ancaman",
    "icon": "🌻",
    "summary": "Cara menyemai benih Zinnia agar tumbuh serempak dalam 3–5 hari: rendam 1–2 jam, posisi benih mendatar (flat), cahaya pagi penuh, & pindah tanam usia 2–3 minggu.",
    "tags": [
      "semai zinnia",
      "benih zinnia",
      "berkecambah",
      "pindah tanam zinnia",
      "benih mendatar",
      "etiolasi",
      "zinnia"
    ],
    "sections": [
      {
        "heading": "1. Langkah Menyemai Benih Bunga Zinnia (Step-by-Step)",
        "type": "steps",
        "items": [
          "<strong>Siapkan Media Semai Poros &amp; Steril:</strong> Gunakan campuran tanah gembur : kompos matang : sekam bakar (<strong>1 : 1 : 1</strong>) yang sudah disiram air panas dan didinginkan.",
          "<strong>Rendam Benih Singkat (1–2 Jam):</strong> Rendam benih pipih Zinnia dalam air hangat kuku selama <strong>1–2 jam</strong> saja (jangan terlalu lama karena kulit biji Zinnia tipis).",
          "<strong>Letakkan Benih Secara Mendatar (Flat):</strong> Buat lubang sedalam <strong>0,5–1 cm</strong>, taruh benih Zinnia dalam posisi tidur mendatar, lalu tutup tipis dengan media halus.",
          "<strong>Tutup 2–3 Hari &amp; Segera Buka Saat Pecah Tunas:</strong> Semprot kabut halus dan tutup 2–3 hari. Benih Zinnia berkecambah sangat cepat dalam <strong>3–5 hari</strong>—segera buka penutup dan beri sinar matahari pagi penuh agar batang tidak memanjang lemah (etiolasi).",
          "<strong>Pindah Tanam (Usia 2–3 Minggu):</strong> Pindahkan bibit Zinnia ke pot pada <strong>sore hari</strong> saat sudah memiliki <strong>2–4 helai daun sejati</strong>."
        ]
      }
    ]
  },
  {
    "id": "kalender-matahari",
    "title": "Kalender Posisi Matahari per Bulan (Medan Maimun)",
    "sourceFile": "Kalender Posisi Matahari per Bulan.txt",
    "category": "matahari",
    "categoryLabel": "Matahari & Pot",
    "icon": "☀️",
    "summary": "Tabel lengkap arah datang sinar, sudut kulminasi (63°–90°), dan kondisi teras atap seng lantai 2 dari Januari sampai Desember.",
    "tags": [
      "matahari",
      "kalender",
      "selatan",
      "utara",
      "zenith",
      "medan maimun",
      "atap seng",
      "januari",
      "februari",
      "maret",
      "april",
      "mei",
      "juni",
      "juli",
      "agustus",
      "september",
      "oktober",
      "november",
      "desember"
    ],
    "sections": [
      {
        "heading": "1. Analisis Geometri Atap Seng Lantai 2 (3,57° LU)",
        "type": "list",
        "items": [
          "Sinar paling miring dari <strong>SELATAN (Desember: ~63°)</strong> menyusup <strong>7° lebih dalam</strong> ke bawah atap seng tinggi dibanding sinar paling miring dari <strong>UTARA (Juni: ~70°)</strong>.",
          "Saat Matahari berada tepat di atas kepala (<strong>Zenith: ~29–30 Maret &amp; ~13–14 September</strong>), atap seng memblokir sinar tengah hari (11.00–14.00) sehingga sinar penuh masuk pada pagi dan sore hari."
        ]
      },
      {
        "heading": "2. Tabel Posisi Matahari Setiap Bulan",
        "type": "table",
        "headers": [
          "Bulan",
          "Arah Sinar Siang",
          "Sudut Tinggi",
          "Kondisi Sinar di Teras Lantai 2"
        ],
        "rows": [
          [
            "Januari",
            "SELATAN",
            "63° – 69°",
            "OPTIMAL. Sinar miring masuk jauh ke bawah atap dari Selatan (Full Sun 6+ jam)."
          ],
          [
            "Februari",
            "SELATAN",
            "69° – 78°",
            "SANGAT BAIK. Sinar masih menembus masuk cukup dalam dari sisi Selatan."
          ],
          [
            "Maret",
            "SELATAN → ZENITH",
            "78° – 90°",
            "TRANSISI. Tegak lurus ~29–30 Maret; mulai terhalang atap saat tengah hari."
          ],
          [
            "April",
            "UTARA",
            "89° – 78°",
            "BERGESER KE UTARA. Sinar siang mulai terhalang atap jika sisi Utara tertutup."
          ],
          [
            "Mei",
            "UTARA",
            "78° – 71°",
            "TEDUH SIANG. Sinar dari Utara; teras Selatan hanya dapat cahaya pantulan &amp; pagi/sore."
          ],
          [
            "Juni",
            "UTARA MAKSIMUM",
            "~70°",
            "TITIK BALIK UTARA (~21 Juni). Sinar paling condong ke Utara; bagian dalam teras teduh."
          ],
          [
            "Juli",
            "UTARA",
            "70° – 75°",
            "TEDUH SIANG. Matahari masih di belahan Utara; sinar langsung terbatas pagi/sore."
          ],
          [
            "Agustus",
            "UTARA",
            "75° – 85°",
            "MENDEKAT KE MEDAN. Sudut sinar mulai meninggi kembali mendekati lintang Medan."
          ],
          [
            "September",
            "UTARA → ZENITH → SELATAN",
            "85° – 90° → 83°",
            "TITIK BALIK SELATAN. Tegak lurus ~13–14 Sept, lalu condong ke Selatan di paruh akhir."
          ],
          [
            "Oktober",
            "SELATAN",
            "83° – 72°",
            "MULAI OPTIMAL. Sinar mulai masuk menyamping dari arah Selatan ke bawah atap."
          ],
          [
            "November",
            "SELATAN",
            "72° – 64°",
            "SANGAT OPTIMAL. Sinar miring Selatan menyinari pot penuh; atap lindungi dari hujan lebat."
          ],
          [
            "Desember",
            "SELATAN MAKSIMUM",
            "~63°",
            "PUNCAK SINAR SELATAN (~21–22 Des). Jangkauan sinar masuk paling dalam ke lantai 2."
          ]
        ]
      }
    ]
  },
  {
    "id": "panduan-tanam-lantai-2",
    "title": "Jadwal Tanam Terbaik & Strategi Penempatan Pot Lantai 2",
    "sourceFile": "Panduan Posisi Matahari dan Tanam Pot Lantai 2.pdf",
    "category": "matahari",
    "categoryLabel": "Matahari & Pot",
    "icon": "🏠",
    "summary": "Jadwal semai terbaik cabai (Akhir Agt–Okt & Awal Jan) dan Zinnia (Okt–Jan), serta trik rotasi posisi pot mengikuti arah matahari di teras atap seng lantai 2.",
    "tags": [
      "jadwal semai",
      "lantai 2",
      "mulsa",
      "geser pot",
      "agustus",
      "oktober",
      "januari",
      "rotasi pot"
    ],
    "sections": [
      {
        "heading": "1. Jadwal Waktu Semai Terbaik di Teras Lantai 2",
        "type": "list",
        "items": [
          "<strong>Cabai — Semai Utama (Akhir Agustus – Oktober):</strong> Tumbuh vegetatif pada Sept–Okt saat cahaya belum menyengat, lalu berbunga &amp; berbuah lebat pada Nov–Feb tepat saat sinar matahari masuk miring penuh dari arah Selatan.",
          "<strong>Cabai — Semai Kedua (Awal Januari):</strong> Panen mulai Maret–April sebelum posisi matahari bergeser jauh ke Utara pada Mei–Juli.",
          "<strong>Zinnia — Semai Utama (Oktober – Januari, ideal Okt/Nov):</strong> Mendapat sinar Selatan penuh sejak dini sehingga batang kokoh tidak etiolasi, mekar lebat Nov–Feb, serta terlindung atap seng dari hujan deras akhir tahun."
        ]
      },
      {
        "heading": "2. Strategi Penempatan & Rotasi Pot Sepanjang Tahun",
        "type": "list",
        "items": [
          "<strong>Periode Oktober – Maret (Matahari di Selatan):</strong> Geser seluruh pot sedekat mungkin ke bibir teras sisi <strong>SELATAN</strong> untuk menangkap sinar miring matahari penuh (6+ jam/hari).",
          "<strong>Periode Mei – Juli (Matahari di Utara):</strong> Sinar siang terhalang atap seng; geser pot ke titik paling terang di pinggir teras agar tetap mendapat cahaya pagi/sore maksimal.",
          "<strong>Gunakan Mulsa &amp; Media Poros:</strong> Pantulan panas seng &amp; lantai beton membuat media cepat kering—selalu pertahankan campuran tanah : kompos : sekam bakar (1:1:1) ditambah mulsa sekam 1–2 cm."
        ]
      }
    ]
  },
  {
    "id": "ukuran-pot",
    "title": "Daftar Ukuran Pot & Kebutuhan Air Siram Harian",
    "sourceFile": "Ukuran² Pot Aku.txt",
    "category": "matahari",
    "categoryLabel": "Matahari & Pot",
    "icon": "🪴",
    "summary": "Data dimensi, volume media tanam, dan takaran air penyiraman 1x sehari (setiap sore) untuk ke-4 ukuran pot di teras lantai 2.",
    "tags": [
      "ukuran pot",
      "pot besar",
      "pot sedang",
      "pot kecil",
      "air siram",
      "sore",
      "1500 ml",
      "700 ml",
      "diameter",
      "volume"
    ],
    "sections": [
      {
        "heading": "1. Spesifikasi Pot & Takaran Air (Siram 1x Sehari Sore)",
        "type": "table",
        "headers": [
          "Nama Pot",
          "Ukuran (Diameter × Tinggi)",
          "Volume Media",
          "Kebutuhan Air Harian"
        ],
        "rows": [
          [
            "1. Pot Besar",
            "Ø 29 cm × T 21 cm",
            "± 9,5 Liter",
            "1.500 – 1.800 ml"
          ],
          [
            "2. Pot Sedang",
            "Ø 22 cm × T 18 cm",
            "± 4,6 Liter",
            "700 – 900 ml"
          ],
          [
            "3. Pot Kecil (A)",
            "Ø 13 cm × T 13 cm",
            "± 1,2 Liter",
            "180 – 250 ml"
          ],
          [
            "4. Pot Kecil (B)",
            "Ø 15 cm × T 11,5 cm",
            "± 1,4 Liter",
            "220 – 300 ml"
          ]
        ]
      },
      {
        "heading": "2. Catatan Penyiraman Teras Lantai 2 Medan",
        "type": "list",
        "items": [
          "<strong>Jadwal rutin:</strong> Penyiraman air biasa dilakukan <strong>1 kali sehari setiap sore</strong> untuk mengganti penguapan akibat suhu terik dataran rendah Medan &amp; pantulan atap seng.",
          "<strong>Penyesuaian saat pemupukan:</strong> Saat jadwal kocoran pupuk bulanan (bersama cangkang telur), takaran air dibagi antara air biasa dan larutan pupuk (Pot Besar: 500 ml air + 500 ml pupuk; Pot Sedang: 200 ml air + 300 ml pupuk; Pot Kecil: 100 ml air + 100 ml pupuk)."
        ]
      }
    ]
  },
  {
    "id": "jadwal-rutin-kebun",
    "title": "Jadwal Rutinitas Perawatan Kebun (Harian, Mingguan & Bulanan)",
    "sourceFile": "Catatan Kebun — Checklist Rutinitas Harian Mingguan Bulanan.txt",
    "category": "matahari",
    "categoryLabel": "Matahari & Pot",
    "icon": "📅",
    "summary": "Ringkasan jadwal praktis harian, mingguan, dan bulanan untuk merawat pohon cabai, zinnia, fermentasi POC, dan kompos ember bertutup.",
    "tags": [
      "jadwal",
      "rutinitas",
      "harian",
      "mingguan",
      "bulanan",
      "checklist",
      "siram sore",
      "buang gas",
      "cangkang telur"
    ],
    "sections": [
      {
        "heading": "1. Checklist Rutin Kebun Teras Lantai 2",
        "type": "table",
        "headers": [
          "Frekuensi",
          "Aktivitas Perawatan",
          "Waktu & Catatan Penting"
        ],
        "rows": [
          [
            "Setiap Pagi",
            "Buang gas botol fermentasi POC + cek panen cabai matang &amp; hama kutu daun.",
            "Pukul <strong>06.30–08.30 WIB</strong>. Longgarkan tutup botol POC 3 detik; petik cabai merah bertangkai penuh."
          ],
          [
            "Setiap Sore",
            "Penyiraman air rutin seluruh pot (Besar: 1.500–1.800 ml | Sedang: 700–900 ml | Kecil: 180–300 ml).",
            "Pukul <strong>16.30–17.30 WIB</strong>. Siram langsung ke media tanah; cek juga sedotan anti-kucing di pot."
          ],
          [
            "1x Seminggu",
            "Semprot pestisida bawang putih pencegahan (1:20) + aduk kompos di ember bertutup + rempel daun tua bawah.",
            "Pagi atau sore teduh. Aduk kompos ember 1 menit lalu tutup rapat kembali."
          ],
          [
            "Tiap 7–14 Hari",
            "Kocor nutrisi POC 2 (Vegetatif: 2 sdm/L tiap 14 hari; Generatif/Buah: 3 sdm/L tiap 7–10 hari).",
            "Pagi hari (06.00–08.00) ke area perakaran 10–15 cm dari batang utama."
          ],
          [
            "1x Sebulan",
            "Tabur tepung cangkang telur halus (Besar: 2 sdm | Sedang: 1 sdm | Kecil: 1 sdt) + cek posisi pot terhadap matahari.",
            "Aduk cangkang telur sedalam 2–3 cm ke tanah atas; geser pot ke bibir Selatan saat Okt–Mar."
          ]
        ]
      }
    ]
  },
  {
    "id": "bagian-pohon-cabai",
    "title": "Bagian-Bagian Pohon Cabai & Penjelasan Fungsinya",
    "sourceFile": "Catatan Kebun — Anatomi & Bagian-Bagian Pohon Cabai.txt",
    "category": "anatomi",
    "categoryLabel": "Anatomi & Ciri Tanaman",
    "icon": "🌶️",
    "summary": "Mengenal struktur lengkap pohon cabai dari akar tunggang-serabut, batang berkayu, percabangan Y (dikotom), daun tunggal, bunga sempurna, buah buni, hingga biji.",
    "tags": [
      "bagian pohon cabai",
      "anatomi cabai",
      "akar cabai",
      "batang cabai",
      "cabang y",
      "dikotom",
      "daun cabai",
      "buah cabai",
      "plasenta",
      "capsaicin"
    ],
    "sections": [
      {
        "heading": "1. Bagian Vegetatif Pohon Cabai (Akar, Batang & Daun)",
        "type": "list",
        "items": [
          "<strong>Akar (Akar Tunggang Semu &amp; Serabut Lateral):</strong> Cabai yang ditanam dari biji memiliki akar tunggang yang menembus ke bawah untuk menopang tegaknya pohon, dikelilingi ribuan <strong>akar serabut halus</strong> yang menyebar mendatar di lapisan atas media pot untuk menyerap air, oksigen, serta nutrisi POC dan kascing cacing.",
          "<strong>Batang Utama (<em>Caulis</em>):</strong> Tumbuh tegak lurus ke atas, berwarna hijau saat muda lalu perlahan mengeras berkayu (<em>lignifikasi</em>) berwarna cokelat keabu-abuan di bagian pangkal agar kuat menopang beban buah.",
          "<strong>Percabangan Y / Dikotom (<em>Dichotomous Branching</em>):</strong> Ciri khas utama pohon cabai. Setelah mencapai ketinggian tertentu (atau setelah dilakukan potong pucuk), batang utama membelah membentuk huruf <strong>'Y'</strong>, dan setiap cabang Y akan terus membelah dua secara berulang. Di titik ketiak percabangan Y inilah kuncup bunga pertama kali muncul.",
          "<strong>Daun Tunggal (<em>Folium</em>):</strong> Tumbuh berseling (<em>alternate</em>) dengan tangkai daun yang jelas. Bentuk helai daun bulat telur meruncing di ujung (<em>ovate-lanceolate</em>), tepi daun rata (<em>entire</em>), permukaan licin agak mengilap tanpa bulu kasar, dengan tulang daun menyirip (<em>pinnate</em>)."
        ]
      },
      {
        "heading": "2. Bagian Generatif Pohon Cabai (Bunga, Buah & Biji)",
        "type": "list",
        "items": [
          "<strong>Bunga Sempurna (<em>Flos</em>):</strong> Muncul menggantung dari ketiak cabang Y, bertangkai pendek, bermahkota putih bersih, dan memiliki benang sari serta putik dalam satu kuntum.",
          "<strong>Buah Cabai (Buah Buni / <em>Berry</em>):</strong> Secara botani tergolong buah buni berongga di bagian dalam. Terdiri dari <strong>tangkai buah</strong>, <strong>kelopak persisten</strong> (topi hijau yang tetap menempel hingga buah matang), <strong>kulit &amp; daging buah (<em>pericarp</em>)</strong>, serta <strong>plasenta/urat putih dalam</strong> tempat menempelnya biji sekaligus pusat penghasil zat pedas <em>capsaicin</em>.",
          "<strong>Biji (<em>Semen</em>):</strong> Berbentuk pipih bundar agak ginjal berwarna kuning pucat krem, tersusun rapat di sepanjang urat plasenta bagian dalam buah."
        ]
      }
    ]
  },
  {
    "id": "bagian-tanaman-zinnia",
    "title": "Bagian-Bagian Tanaman Zinnia & Penjelasan Fungsinya",
    "sourceFile": "Catatan Kebun — Anatomi & Bagian-Bagian Tanaman Zinnia.txt",
    "category": "anatomi",
    "categoryLabel": "Anatomi & Ciri Tanaman",
    "icon": "🌻",
    "summary": "Mengenal struktur lengkap tanaman bunga Zinnia: akar serabut cepat tumbuh, batang berongga berbulu kasar, daun duduk berhadapan, hingga kepala bunga majemuk.",
    "tags": [
      "bagian tanaman zinnia",
      "anatomi zinnia",
      "batang berongga",
      "daun zinnia",
      "berhadapan",
      "sessile",
      "pedunkel",
      "zinnia"
    ],
    "sections": [
      {
        "heading": "1. Bagian Vegetatif Tanaman Zinnia (Akar, Batang & Daun)",
        "type": "list",
        "items": [
          "<strong>Akar Serabut (<em>Fibrous Root</em>):</strong> Sistem perakaran serabut yang tumbuh sangat cepat menyebar di dalam pot untuk menyerap air dalam jumlah besar guna menopang penguapan daunnya yang lebar.",
          "<strong>Batang Tegak Berongga &amp; Berbulu Kasar:</strong> Batang Zinnia berwarna hijau (kadang semburat kemerahan), berbentuk silindris dengan <strong>bagian tengah berongga/empulur lunak</strong>, serta permukaan luar berbulu halus agak kasar (<em>hispid</em>). Karena berongga, batang Zinnia mudah patah jika tertekuk tajam dan membutuhkan Kalsium cangkang telur agar tetap kokoh.",
          "<strong>Daun Duduk Berhadapan (<em>Opposite &amp; Sessile</em>):</strong> Daun Zinnia tumbuh <strong>berpasangan saling berhadapan</strong> di setiap buku batang (<em>node</em>) dan <strong>tidak memiliki tangkai daun (duduk langsung memeluk batang)</strong>. Helai daun berbentuk lanset hingga bulat telur lebar, bertekstur kaku, dan permukaannya terasa kasar seperti amplas halus."
        ]
      },
      {
        "heading": "2. Bagian Generatif Tanaman Zinnia (Tangkai Bunga, Kepala Bunga & Biji)",
        "type": "list",
        "items": [
          "<strong>Tangkai Bunga Panjang (<em>Peduncle</em>):</strong> Tangkai khusus yang menjulur tegak di ujung batang untuk mengangkat kepala bunga ke arah sinar matahari penuh agar mudah terlihat serangga penyerbuk.",
          "<strong>Kepala Bunga Majemuk (<em>Capitulum</em>):</strong> Bagian warna-warni yang kita lihat sebenarnya bukan satu bunga tunggal, melainkan kumpulan puluhan hingga ratusan bunga kecil (<em>floret</em>) yang duduk rapat di atas satu dasar bunga.",
          "<strong>Biji (<em>Achene</em>):</strong> Berbeda dari cabai yang bijinya berada di dalam buah berdaging, biji Zinnia menempel langsung di dasar kelopak bunga kering. Terdiri dari dua bentuk biji dalam satu bunga: <strong>biji pipih seperti perisai</strong> dan <strong>biji ramping memanjang</strong>."
        ]
      }
    ]
  },
  {
    "id": "bagian-bunga-cabai-keunikan",
    "title": "Bagian Bunga Cabai, Penjelasan & Keunikannya",
    "sourceFile": "Catatan Kebun — Anatomi Bunga Cabai & Keunikannya.txt",
    "category": "anatomi",
    "categoryLabel": "Anatomi & Ciri Tanaman",
    "icon": "🤍",
    "summary": "Struktur lengkap bunga cabai (kelopak, mahkota putih 5–6 helai, benang sari, putik, bakal buah) serta keunikan bunga sempurna yang bisa menyerbuk sendiri.",
    "tags": [
      "bunga cabai",
      "bagian bunga cabai",
      "kelopak",
      "mahkota",
      "benang sari",
      "putik",
      "hermafrodit",
      "menyerbuk sendiri",
      "keunikan bunga cabai"
    ],
    "sections": [
      {
        "heading": "1. Bagian-Bagian Bunga Cabai dan Penjelasannya",
        "type": "list",
        "items": [
          "<strong>Tangkai Bunga (<em>Pedicel</em>):</strong> Penghubung bunga dengan ketiak percabangan Y yang melengkung ke bawah sehingga posisi bunga menghadap ke tanah.",
          "<strong>Kelopak Bunga (<em>Calyx</em>):</strong> Lapisan pelindung terluar berwarna hijau berbentuk mangkuk bergerigi 5–6 di pangkal bunga. Kelopak ini tidak rontok setelah mekar, melainkan terus membesar menjadi 'topi hijau' di pangkal buah cabai.",
          "<strong>Mahkota Bunga (<em>Corolla</em>):</strong> Terdiri dari <strong>5–6 helai kelopak mahkota berwarna putih bersih</strong> (pada varietas tertentu kadang putih kehijauan atau keunguan) yang mekar membentuk bintang.",
          "<strong>Benang Sari (<em>Stamen</em> — Alat Kelamin Jantan):</strong> Berjumlah <strong>5–6 buah</strong> yang berdiri melingkari putik, terdiri dari tangkai sari putih dan kepala sari (<em>anther</em>) berwarna kebiruan/keunguan yang menghasilkan serbuk sari kuning.",
          "<strong>Putik (<em>Pistil</em> — Alat Kelamin Betina):</strong> Terletak tepat di pusat bunga, terdiri dari kepala putik (<em>stigma</em>) yang lengket penangkap serbuk sari, tangkai putik (<em>style</em>), dan <strong>bakal buah (<em>ovary</em>)</strong> di bagian pangkal yang akan membesar menjadi buah cabai."
        ]
      },
      {
        "heading": "2. Keunikan Bunga Cabai",
        "type": "list",
        "items": [
          "<strong>Bunga Sempurna / Hermafrodit (Bisa Menyerbuk Sendiri):</strong> Setiap satu kuntum bunga cabai memiliki organ jantan dan betina sekaligus yang matang hampir bersamaan, sehingga <strong>tidak membutuhkan bantuan manusia atau pohon pasangan</strong> untuk berbuah di teras lantai 2.",
          "<strong>Posisi Bunga Menggantung ke Bawah (<em>Pendulous</em>):</strong> Posisi menghadap ke bawah bukan kebetulan—gravitasi membuat serbuk sari yang jatuh dari kepala sari otomatis meluncur tepat mengenai kepala putik di bawahnya, sekaligus melindungi serbuk sari agar tidak tercuci air embun atau gerimis.",
          "<strong>Mahkota Gugur Saat Pembuahan Berhasil:</strong> Jika penyerbukan berhasil, mahkota putih akan layu dan lepas sendiri dalam 2–3 hari sambil meninggalkan putik hijau kecil yang membengkak jadi bakal buah. Sebaliknya, jika bunga rontok bersama seluruh tangkainya dari ketiak cabang, berarti tanaman mengalami stres panas, telat siram, atau kurang Kalium/Fosfor."
        ]
      }
    ]
  },
  {
    "id": "bagian-bunga-zinnia-keunikan",
    "title": "Bagian Bunga Zinnia, Penjelasan & Keunikannya",
    "sourceFile": "Catatan Kebun — Anatomi Bunga Zinnia & Keunikannya.txt",
    "category": "anatomi",
    "categoryLabel": "Anatomi & Ciri Tanaman",
    "icon": "🌼",
    "summary": "Mengenal struktur bunga majemuk Zinnia (Involukrum, Bunga Tepi/Pita betina, Bunga Tabung/Cakram biseksual) serta keunikan pseudoanthium dan biji kembar.",
    "tags": [
      "bunga zinnia",
      "bagian bunga zinnia",
      "bunga tepi",
      "ray florets",
      "bunga tabung",
      "disc florets",
      "involukrum",
      "keunikan bunga zinnia",
      "pseudoanthium"
    ],
    "sections": [
      {
        "heading": "1. Bagian-Bagian Bunga Zinnia dan Penjelasannya",
        "type": "list",
        "items": [
          "<strong>Daun Pembalut (<em>Involukrum / Phyllaries</em>):</strong> Susunan sisik-sisik hijau bertumpuk rapat seperti genteng di bagian bawah kepala bunga yang berfungsi membungkus dan melindungi kuncup bunga sebelum mekar.",
          "<strong>Dasar Bunga (<em>Receptacle</em>):</strong> Cakram bantalan tempat duduknya seluruh bunga-bunga kecil di bagian atas tangkai.",
          "<strong>Bunga Tepi / Bunga Pita (<em>Ray Florets</em>):</strong> Deretan helai mahkota lebar berwarna cerah (merah, oranye, kuning, pink, ungu, putih) di lingkaran luar. Secara botani, setiap satu helai kelopak warna-warni ini adalah <strong>satu bunga betina mandiri</strong> yang hanya memiliki <strong>putik bercabang dua membentuk huruf 'V'</strong> di pangkalnya (tidak punya benang sari).",
          "<strong>Bunga Tabung / Bunga Cakram (<em>Disc Florets</em>):</strong> Kumpulan bunga kecil berbentuk bintang kuning/emas yang tersusun melingkar di bagian cakram tengah. Setiap bunga tabung bersifat <strong>biseksual (lengkap)</strong> karena memiliki benang sari penghasil serbuk sari sekaligus putik di dalamnya."
        ]
      },
      {
        "heading": "2. Keunikan Bunga Zinnia",
        "type": "list",
        "items": [
          "<strong>Satu Kepala Bunga adalah 'Koloni' Ratusan Bunga (<em>Pseudoanthium</em>):</strong> Apa yang tampak seperti satu kuntum bunga Zinnia sebenarnya adalah koloni 50–200+ bunga mini yang mekar bertahap dari lingkaran terluar menuju pusat cakram, sehingga satu kuntum bunga bisa bertahan segar berminggu-minggu.",
          "<strong>Memiliki Dua Bentuk Biji Berbeda dalam Satu Bunga (<em>Heterocarpy</em>):</strong> Bunga Tepi di lingkaran luar menghasilkan <strong>biji pipih melebar seperti mata panah/perisai</strong>, sedangkan Bunga Tabung di cakram tengah menghasilkan <strong>biji ramping memanjang</strong>. Keduanya sama-sama subur jika berhasil diserbuki!",
          "<strong>Warna Tidak Pudar di Bawah Terik Matahari:</strong> Berbeda dari banyak bunga hias lain yang pucat saat kepanasan, pigmen kelopak Zinnia justru semakin tajam dan cerah ketika mendapat sinar matahari penuh 6–8 jam/hari.",
          "<strong>Bunga Ganda (<em>Double-Flowered</em>) Didominasi Bunga Tepi:</strong> Pada varietas Zinnia bertumpuk tebal (seperti <em>California Giant</em> atau <em>Pompon</em>), sebagian besar bunga tabung berubah menjadi bunga tepi warna-warni sehingga sangat cantik seperti pom-pom."
        ]
      }
    ]
  },
  {
    "id": "perbedaan-ciri-zinnia-dan-cabai",
    "title": "Perbedaan Ciri Fisik Tanaman Zinnia dan Pohon Cabai",
    "sourceFile": "Catatan Kebun — Perbedaan Ciri Tanaman Zinnia vs Pohon Cabai.txt",
    "category": "anatomi",
    "categoryLabel": "Anatomi & Ciri Tanaman",
    "icon": "⚖️",
    "summary": "Tabel perbandingan lengkap ciri fisik tanaman bunga Zinnia vs pohon cabai mulai dari daun, batang, akar, bunga, hasil panen biji, hingga karakter tumbuhnya.",
    "tags": [
      "perbedaan zinnia dan cabai",
      "ciri zinnia",
      "ciri cabai",
      "perbedaan daun",
      "perbedaan batang",
      "perbedaan bunga",
      "perbandingan"
    ],
    "sections": [
      {
        "heading": "1. Tabel Perbandingan Lengkap Zinnia vs Pohon Cabai",
        "type": "table",
        "headers": [
          "Bagian / Ciri",
          "Tanaman Bunga Zinnia (Asteraceae)",
          "Pohon Cabai (Solanaceae)"
        ],
        "rows": [
          [
            "<strong>Daun (Susunan &amp; Tangkai)</strong>",
            "Tumbuh <strong>berhadapan (berpasangan)</strong> di tiap buku batang dan <strong>duduk langsung tanpa tangkai</strong> (pangkal daun memeluk batang).",
            "Tumbuh <strong>berseling tunggal</strong> dan memiliki <strong>tangkai daun (<em>petiole</em>)</strong> yang panjang &amp; jelas."
          ],
          [
            "<strong>Tekstur &amp; Bentuk Daun</strong>",
            "Permukaan <strong>kasar berbulu kaku</strong> (seperti amplas halus), helai agak kaku, mudah terkena jamur embun tepung jika lembap.",
            "Permukaan <strong>halus licin mengilap</strong> (tidak berbulu kasar), helai lebih lentur, sering diincar kutu daun &amp; tungau."
          ],
          [
            "<strong>Batang &amp; Percabangan</strong>",
            "Batang lunak <strong>berongga di tengah</strong> &amp; berbulu kasar; cabang tumbuh dari ketiak pasangan daun berhadapan.",
            "Batang pejal yang makin tua <strong>mengeras berkayu</strong>; membentuk <strong>percabangan huruf 'Y' (dikotom)</strong>."
          ],
          [
            "<strong>Sistem Perakaran</strong>",
            "<strong>Akar serabut</strong> dangkal yang tumbuh sangat cepat.",
            "<strong>Akar tunggang semu</strong> disertai akar serabut lateral yang lebih dalam &amp; kuat."
          ],
          [
            "<strong>Struktur &amp; Posisi Bunga</strong>",
            "<strong>Bunga majemuk</strong> bertumpuk warna-warni menghadap tegak ke atas di ujung tangkai panjang; butuh bantuan serangga/kuas agar semua biji terisi.",
            "<strong>Bunga tunggal sempurna</strong> bermahkota putih menggantung menghadap ke bawah di ketiak cabang Y; dapat menyerbuk sendiri."
          ],
          [
            "<strong>Bentuk Biji &amp; Wadahnya</strong>",
            "Tidak membentuk buah berdaging; biji kering menempel di dasar kelopak bunga dengan <strong>2 bentuk (pipih &amp; ramping)</strong>.",
            "Biji berada di dalam <strong>buah cabai berdaging pedas</strong>; bentuk biji seragam <strong>pipih bundar krem</strong>."
          ],
          [
            "<strong>Kecepatan &amp; Masa Hidup</strong>",
            "Sangat cepat: kecambah <strong>3–5 hari</strong>, mekar <strong>45–65 HSS</strong>; tanaman semusim (<em>annual</em>) yang cepat selesai siklusnya.",
            "Lebih bertahap: kecambah <strong>7–14 hari</strong>, panen <strong>75–100 HSS</strong>; berumur panjang &amp; bisa diremajakan berkali-kali."
          ]
        ]
      },
      {
        "heading": "2. Ringkasan Ciri Paling Mudah Dikenali Saat Masih Bibit",
        "type": "list",
        "items": [
          "<strong>Lihat tangkai daun &amp; teksturnya:</strong> Jika daun muda tumbuh berpasangan kiri-kanan menempel langsung ke batang dan terasa kasar berbulu saat diraba, itu pasti <strong>Zinnia</strong>. Jika daun tumbuh bergantian dengan tangkai kecil dan permukaannya licin mulus, itu <strong>Cabai</strong>.",
          "<strong>Perbedaan kebutuhan sinar matahari:</strong> Zinnia sangat rakus sinar matahari langsung (wajib 6–8 jam/hari agar tidak tumbuh kurus panjang/etiolasi), sedangkan cabai masih bisa beradaptasi baik dengan cahaya pagi/sore 4–6 jam pada bulan-bulan saat matahari condong ke Utara."
        ]
      }
    ]
  },
  {
    "id": "ancaman-musim-panas-hujan-medan",
    "title": "Ancaman Dataran Rendah Medan pada Musim Panas & Musim Hujan per Bulan (Teras Lantai 2)",
    "sourceFile": "Catatan Kebun — Kalender Musim Panas & Hujan Medan Teras Lantai 2.txt",
    "category": "hama",
    "categoryLabel": "Hama, Penyakit & Ancaman",
    "icon": "🌦️",
    "summary": "Peta ancaman musiman khusus rumahmu di Medan (3,57° LU): musim kemarau panas (Feb–Mar & Jun–Agt) vs puncak musim hujan (Sep–Des & Apr–Mei) beserta mitigasinya.",
    "tags": [
      "musim panas",
      "musim hujan",
      "medan",
      "dataran rendah",
      "teras lantai 2",
      "februari maret",
      "oktober november",
      "juni agustus",
      "pancaroba",
      "ancaman musiman"
    ],
    "sections": [
      {
        "heading": "1. Pola Musim di Medan (3,57° LU) & Pengaruhnya ke Teras Atap Seng Lantai 2",
        "type": "list",
        "items": [
          "<strong>Iklim khatulistiwa dua puncak (Bimodal):</strong> Berbeda dari Pulau Jawa yang hanya punya 1 musim hujan dan 1 kemarau panjang, Kota Medan memiliki <strong>2 periode musim panas/kering</strong> (<strong>Februari–Maret</strong> dan <strong>Juni–Agustus</strong>) serta <strong>2 periode musim hujan</strong> (puncak hujan lebat <strong>September–Desember</strong> dan hujan lokal/pancaroba <strong>April–Mei</strong>).",
          "<strong>Efek ganda pada teras atap seng lantai 2:</strong> Saat <strong>Februari–Maret</strong>, musim kering bertemu posisi matahari Selatan/Zenith sehingga teras terasa paling panas menyengat. Sebaliknya, saat <strong>Oktober–Desember</strong>, sinar miring Selatan masuk maksimal tetapi diiringi hujan angin sore/malam yang sering menampar masuk dari bibir teras Selatan."
        ]
      },
      {
        "heading": "2. Peta Ancaman per Musim & Bulan di Teras Rumahmu",
        "type": "table",
        "headers": [
          "Periode Bulan & Musim",
          "Kondisi Teras Lantai 2",
          "Ancaman Utama Tanaman",
          "Langkah Antisipasi Wajib"
        ],
        "rows": [
          [
            "<strong>Februari – Maret</strong><br/><em>Musim Panas / Kemarau Utama</em>",
            "Curah hujan paling rendah, suhu siang 33–35°C, sinar Selatan/Zenith terik menyengat &amp; lantai beton membara.",
            "• <strong>Heat stress</strong> (daun layu siang) &amp; tanah pot cepat kering menyusut.<br/>• <strong>Sunscald</strong> (buah cabai terbakar bercak putih).<br/>• Ledakan hama kering: <strong>Tungau, Thrips (daun keriting), &amp; Kutu Kebul (Virus Kuning)</strong>.",
            "• Wajib pasang <strong>mulsa sekam 1–2 cm</strong> &amp; alas bawah pot.<br/>• Disiplin siram sore rutin (jangan siram jam 12 siang).<br/>• Pasang <strong>perangkap likat kuning</strong> &amp; semprot bawang putih 1x/minggu."
          ],
          [
            "<strong>April – Mei</strong><br/><em>Musim Hujan Peralihan (Pancaroba)</em>",
            "Siang gerah lembap, sering turun hujan lokal sore/malam; matahari mulai bergeser ke arah Utara.",
            "• <strong>Jamur Embun Tepung</strong> pada daun Zinnia &amp; tajuk dalam cabai.<br/>• Serangan <strong>Lalat Buah</strong> &amp; <strong>Ulat</strong> meningkat karena kelembapan naik.",
            "• Pangkas/pruning daun bawah yang rimbun.<br/>• Pasang <strong>perangkap botol lalat buah</strong> &amp; cek ulat setiap pagi."
          ],
          [
            "<strong>Juni – Agustus</strong><br/><em>Musim Panas / Kemarau Tengah Tahun</em>",
            "Udara siang panas kering (32–34°C), namun matahari berada di <strong>Utara</strong> sehingga bagian dalam teras Selatan teduh siang.",
            "• <strong>Etiolasi</strong> (bibit tumbuh kurus tinggi kurang cahaya langsung).<br/>• Penguapan akibat angin kering siang &amp; serangan <strong>Tungau / Kutu Daun</strong> pada tunas baru.",
            "• Geser pot ke bibir teras paling terang agar dapat cahaya pagi/sore maksimal.<br/>• Mulai semai cabai gelombang utama di <strong>akhir Agustus</strong>."
          ],
          [
            "<strong>September – Desember</strong><br/><em>Puncak Musim Hujan Medan</em><br/>(Terlebat: Okt – Nov)",
            "Hujan lebat disertai angin kencang sore/malam menampar masuk dari sisi Selatan; kelembapan udara 80–90%+.",
            "• <strong>Penyakit Patek / Antraknosa</strong> pada buah cabai.<br/>• <strong>Busuk Akar &amp; Pangkal Batang (<em>Phytophthora</em>)</strong> jika pot tertampias hujan terus.<br/>• <strong>Jamur Putih Tepung</strong> &amp; <strong>Bunga Cabai Rontok</strong> saat mendung berhari-hari.",
            "• Cek tanah dengan jari sebelum siram sore (lewati siram jika pot sudah basah kena tampias hujan).<br/>• Pastikan <strong>cacing tanah &amp; lubang bawah pot</strong> lancar agar air tidak menggenang.<br/>• Semprot pencegahan baking soda / bawang putih pagi cerah."
          ],
          [
            "<strong>Januari</strong><br/><em>Transisi Hujan ke Kemarau</em>",
            "Hujan mulai berkurang, sinar miring Selatan masuk penuh 6+ jam/hari — masa puncak panen &amp; mekar.",
            "• Kelelahan nutrisi saat cabai berbuah lebat (risiko <strong>Busuk Ujung Buah</strong> jika kurang kalsium/air).",
            "• Rutin kocor <strong>POC 2 generatif (3 sdm/L)</strong> tiap 7–10 hari + tabur <strong>tepung cangkang telur</strong> bulanan."
          ]
        ]
      },
      {
        "heading": "3. Prinsip Emas Menghadapi Pergantian Musim di Medan",
        "type": "list",
        "items": [
          "<strong>Saat Musim Panas (Feb–Mar &amp; Jun–Agt):</strong> Musuh utamamu adalah <em>kekeringan media, panas lantai beton, dan hama penghisap mikro (Tungau, Thrips, Kutu Kebul)</em>. Fokus pada mulsa, alas pot, penyiraman sore tepat waktu, dan semprot balik daun.",
          "<strong>Saat Musim Hujan (Sep–Des &amp; Apr–Mei):</strong> Musuh utamamu adalah <em>kelembapan berlebih dan jamur (Patek, Embun Tepung, Busuk Akar)</em>. Fokus pada drainase poros (sekam bakar + cacing tanah), pruning daun rimbun, dan tidak menyiram saat tanah masih basah terkena tampias hujan."
        ]
      }
    ]
  },
  {
    "id": "air-tirtanadi-aerator",
    "title": "Mengolah Air Keran PDAM Tirtanadi Semalaman + Aerator Batu untuk Siram Sore",
    "sourceFile": "Catatan Kebun — Air Keran PDAM Tirtanadi & Aerator Batu.txt",
    "category": "pupuk",
    "categoryLabel": "Pupuk, Media & Tanah",
    "icon": "🫧",
    "summary": "Manfaat menampung air keran PDAM Tirtanadi di ember dari malam hingga sore (deklorinasi alami) dan cara memaksimalkannya dengan aerator batu beroksigen.",
    "tags": [
      "air tirtanadi",
      "pdam",
      "air keran",
      "ember",
      "endapkan air",
      "semalaman",
      "kaporit",
      "klorin",
      "aerator",
      "aerator batu",
      "air stone",
      "oksigen",
      "siram sore"
    ],
    "sections": [
      {
        "heading": "1. Mengapa Menampung Air PDAM Tirtanadi Semalaman Hingga Sore Sangat Bagus?",
        "type": "list",
        "items": [
          "<strong>Deklorinasi Alami (Menguapkan Gas Kaporit):</strong> Air keran langsung dari aliran PDAM Tirtanadi mengandung sisa kaporit/klorin untuk menjaga kebersihan pipa. Jika langsung disiramkan ke pot, kaporit dapat membunuh mikroba baik dari <strong>POC 1 / POC 2</strong> serta membuat <strong>cacing tanah</strong> di dalam pot kepanasan dan kabur. Mendiamkannya di ember dari malam hingga sore (±16–20 jam) memberi waktu gas klorin menguap bebas ke udara.",
          "<strong>Penyetaraan Suhu Air (Anti-Shock Akar):</strong> Air yang baru keluar dari pipa sering kali berbeda suhu dengan udara teras lantai 2. Setelah diinapkan semalaman hingga sore hari, suhu air menyatu dengan suhu lingkungan sehingga akar cabai dan Zinnia menyerapnya dengan nyaman tanpa stres.",
          "<strong>Pengendapan Partikel Halus:</strong> Bila suatu malam aliran air PDAM sempat agak keruh setelah perbaikan pipa, endapan halus akan turun ke dasar ember sehingga air siraman bagian atas tetap jernih."
        ]
      },
      {
        "heading": "2. Fungsi & Keuntungan Tambahan Memakai Aerator Batu (Air Stone)",
        "type": "list",
        "items": [
          "<strong>Mempercepat Penguapan Kaporit (Dari 20 Jam Jadi 2–4 Jam):</strong> Gelembung udara mikro dari aerator batu terus mengaduk air dari dasar ember ke permukaan, sehingga sisa kaporit menguap 4–5 kali lebih cepat dibanding air yang didiamkan diam.",
          "<strong>Menciptakan Air Kaya Oksigen Terlarut (<em>Dissolved Oxygen</em>):</strong> Aerator batu melarutkan ribuan gelembung oksigen aktif ke dalam air ember. Saat disiramkan ke pot pada sore hari, air beroksigen ini menyegarkan bulu-bulu akar, mempercepat penyerapan Kalium &amp; Kalsium, mencegah akar lemas di media lembap, dan membuat <strong>cacing tanah</strong> makin aktif menggemburkan tanah.",
          "<strong>Mengaktifkan Enceran POC Sebelum Dikocor:</strong> Saat jadwal pemupukan POC 2 atau POC 1, kamu juga bisa mencampur takaran POC ke dalam ember air endapan lalu menyalakan aerator batu selama <strong>15–30 menit</strong> sebelum dikocorkan ke pot agar mikroba pengurai makin bertenaga (<em>catatan: jangan masukkan batu aerator ke dalam botol biang POC kental yang sedang difermentasi tertutup</em>)."
        ]
      },
      {
        "heading": "3. Cara Praktis & Aturan Aman Pemakaian Aerator Batu di Ember",
        "type": "steps",
        "items": [
          "<strong>Tampung Air Malam Hari Seperti Biasa:</strong> Isi ember di malam hari dan biarkan tutup ember terbuka (atau ditutup jaring tipis agar nyamuk tidak bertelur, namun gas kaporit tetap bebas keluar).",
          "<strong>Nyalakan Aerator Batu 1–2 Jam Sebelum Siram Sore:</strong> Celupkan batu aerator hingga menyentuh dasar ember dan nyalakan mesin aerator sekitar <strong>1–2 jam sebelum menyiram sore</strong> (misalnya pukul 15.00–16.30 WIB), atau nyalakan semalaman bila memakai pengatur waktu.",
          "<strong>Posisikan Mesin Pompa Lebih Tinggi dari Ember:</strong> Selalu letakkan mesin pompa udara aerator di tempat yang lebih tinggi daripada permukaan air ember (atau pasang katup searah / <em>check valve</em>) supaya air ember tidak mengalir balik masuk ke mesin jika listrik tiba-tiba padam.",
          "<strong>Sikat Batu Aerator Tiap 2–3 Minggu:</strong> Bersihkan permukaan batu aerator dengan sikat lembut tanpa sabun setiap 2–3 minggu agar pori-pori gelembung udara tetap halus dan tidak tersumbat kerak kapur."
        ]
      }
    ]
  },
  {
    "id": "jadwal-penaburan-cangkang-telur",
    "title": "Jadwal & Umur Penaburan Cangkang Telur (Tabel Tanggal Sabtu Akhir Bulan)",
    "sourceFile": "Catatan Kebun — Jadwal & Tanggal Penaburan Cangkang Telur.txt",
    "category": "pupuk",
    "categoryLabel": "Pupuk, Media & Tanah",
    "icon": "🗓️",
    "summary": "Panduan umur mulai penaburan tepung cangkang telur pada Cabai & Zinnia, takaran per pot, serta tabel tanggal 2 Sabtu akhir bulan lengkap.",
    "tags": [
      "penaburan cangkang telur",
      "umur cangkang telur",
      "sabtu akhir bulan",
      "tanggal cangkang telur",
      "jadwal cangkang telur",
      "takaran cangkang telur",
      "kalsium",
      "2026",
      "2027"
    ],
    "sections": [
      {
        "heading": "1. Umur Tanaman Mulai Ditabur Tepung Cangkang Telur",
        "type": "list",
        "items": [
          "<strong>Campuran Media Awal (0 HST — Sebelum Pindah Tanam):</strong> Saat pertama kali meracik media tanam di pot, campurkan <strong>1–2 sdm</strong> tepung cangkang telur halus ke dalam adonan tanah sebagai cadangan kalsium dasar.",
          "<strong>Pohon Cabai — Mulai Umur 14–21 HST (Hari Setelah Tanam Pindah Pot):</strong> Mulai penaburan rutin pertama saat bibit cabai di pot sudah berumur <strong>2–3 minggu setelah pindah tanam</strong> (memiliki <strong>6–8 helai daun sejati</strong> dan akar sudah mencengkeram media). Jangan ditabur saat masih kecambah semai (0–10 hari) karena akar muda belum siap menyerap. Dilanjutkan rutin <strong>1 bulan sekali</strong> hingga masa berbuah lebat.",
          "<strong>Tanaman Bunga Zinnia — Mulai Umur 14 HST Setelah Pindah Pot:</strong> Mulai ditabur saat Zinnia berumur <strong>2 minggu setelah pindah tanam</strong> (±4–5 minggu sejak semai, sebelum tangkai bunga meninggi) agar dinding sel batang Zinnia yang berongga tumbuh tebal kokoh dan tidak mudah patah tertiup angin teras lantai 2. Dilanjutkan rutin <strong>1 bulan sekali</strong>."
        ]
      },
      {
        "heading": "2. Takaran & Aturan Penaburan Setiap Sabtu Akhir Bulan",
        "type": "list",
        "items": [
          "<strong>Takaran Wajib per Ukuran Pot (1 Bulan Sekali):</strong> <strong>Pot Besar (Ø 29 cm): 2 SDM</strong> (±25–30 g) | <strong>Pot Sedang (Ø 22 cm): 1 SDM</strong> (±10–15 g) | <strong>Pot Kecil A &amp; B (Ø 13–15 cm): 1 SDT</strong> (±5 g).",
          "<strong>Cara Pakai Pilihan 2 Sabtu Akhir Bulan:</strong> Dalam setiap bulan disediakan <strong>2 pilihan tanggal Sabtu di akhir bulan</strong> (Sabtu kedua terakhir dan Sabtu terakhir). Pilih <strong>1 tanggal saja per bulan</strong> yang paling luang waktumu (misal rutin di Sabtu terakhir, atau maju ke Sabtu kedua terakhir jika akhir bulan sibuk) agar jarak antar-pemberian tetap terjaga 3–5 minggu sekali.",
          "<strong>Teknik Tabur &amp; Aduk:</strong> Gemburkan tanah melingkar di pinggir pot (jarak 5–10 cm dari batang utama), taburkan tepung cangkang telur halus sesuai takaran, lalu <strong>aduk rata sedalam 2–3 cm</strong> ke dalam tanah agar tidak hanyut terbawa air siraman sore."
        ]
      },
      {
        "heading": "3. Tabel Tanggal Penaburan (2 Sabtu Akhir Setiap Bulan)",
        "type": "table",
        "headers": [
          "Bulan",
          "2 Sabtu Akhir Bulan (Tahun 2026)",
          "2 Sabtu Akhir Bulan (Tahun 2027)"
        ],
        "rows": [
          [
            "<strong>Januari</strong>",
            "Sabtu, <strong>24</strong> &amp; <strong>31</strong> Januari 2026",
            "Sabtu, <strong>23</strong> &amp; <strong>30</strong> Januari 2027"
          ],
          [
            "<strong>Februari</strong>",
            "Sabtu, <strong>21</strong> &amp; <strong>28</strong> Februari 2026",
            "Sabtu, <strong>20</strong> &amp; <strong>27</strong> Februari 2027"
          ],
          [
            "<strong>Maret</strong>",
            "Sabtu, <strong>21</strong> &amp; <strong>28</strong> Maret 2026",
            "Sabtu, <strong>20</strong> &amp; <strong>27</strong> Maret 2027"
          ],
          [
            "<strong>April</strong>",
            "Sabtu, <strong>18</strong> &amp; <strong>25</strong> April 2026",
            "Sabtu, <strong>17</strong> &amp; <strong>24</strong> April 2027"
          ],
          [
            "<strong>Mei</strong>",
            "Sabtu, <strong>23</strong> &amp; <strong>30</strong> Mei 2026",
            "Sabtu, <strong>22</strong> &amp; <strong>29</strong> Mei 2027"
          ],
          [
            "<strong>Juni</strong>",
            "Sabtu, <strong>20</strong> &amp; <strong>27</strong> Juni 2026",
            "Sabtu, <strong>19</strong> &amp; <strong>26</strong> Juni 2027"
          ],
          [
            "<strong>Juli</strong>",
            "Sabtu, <strong>18</strong> &amp; <strong>25</strong> Juli 2026",
            "Sabtu, <strong>24</strong> &amp; <strong>31</strong> Juli 2027"
          ],
          [
            "<strong>Agustus</strong>",
            "Sabtu, <strong>22</strong> &amp; <strong>29</strong> Agustus 2026",
            "Sabtu, <strong>21</strong> &amp; <strong>28</strong> Agustus 2027"
          ],
          [
            "<strong>September</strong>",
            "Sabtu, <strong>19</strong> &amp; <strong>26</strong> September 2026",
            "Sabtu, <strong>18</strong> &amp; <strong>25</strong> September 2027"
          ],
          [
            "<strong>Oktober</strong>",
            "Sabtu, <strong>24</strong> &amp; <strong>31</strong> Oktober 2026",
            "Sabtu, <strong>23</strong> &amp; <strong>30</strong> Oktober 2027"
          ],
          [
            "<strong>November</strong>",
            "Sabtu, <strong>21</strong> &amp; <strong>28</strong> November 2026",
            "Sabtu, <strong>20</strong> &amp; <strong>27</strong> November 2027"
          ],
          [
            "<strong>Desember</strong>",
            "Sabtu, <strong>19</strong> &amp; <strong>26</strong> Desember 2026",
            "Sabtu, <strong>18</strong> &amp; <strong>25</strong> Desember 2027"
          ]
        ]
      }
    ]
  },
  {
    "id": "diagnosis-nutrisi-daun",
    "title": "Membaca Tanda Kekurangan & Kelebihan Nutrisi pada Daun Cabai & Zinnia",
    "sourceFile": "Catatan Kebun — Diagnosis Nutrisi dari Warna & Bentuk Daun.txt",
    "category": "anatomi",
    "categoryLabel": "Anatomi & Ciri Tanaman",
    "icon": "🩺",
    "summary": "Panduan cepat membedakan daun menguning/melengkung akibat kekurangan Nitrogen, Kalium, Magnesium, atau kelebihan POC dibanding serangan hama.",
    "tags": [
      "kekurangan nutrisi",
      "kelebihan nutrisi",
      "daun kuning",
      "daun melengkung ke bawah",
      "overdosis poc",
      "nitrogen",
      "kalium",
      "magnesium",
      "diagnosis daun"
    ],
    "sections": [
      {
        "heading": "1. Tabel Gejala Nutrisi pada Daun & Solusi Organiknya",
        "type": "table",
        "headers": [
          "Gejala pada Daun",
          "Penyebab Nutrisi",
          "Langkah Perbaikan 100% Organik"
        ],
        "rows": [
          [
            "<strong>Daun tua paling bawah menguning merata</strong> lalu gugur, sementara pucuk tetap hijau namun kecil.",
            "Kekurangan <strong>Nitrogen (N)</strong> (unsur N ditarik tanaman dari daun tua ke pucuk).",
            "Kocor <strong>POC 2 dosis vegetatif (2 sdm / 1 L air)</strong> atau tambahkan 1–2 cm <strong>kompos matang ampas POC</strong> di permukaan pot."
          ],
          [
            "<strong>Pinggir/ujung daun tua menguning lalu mengering cokelat</strong> seperti terbakar ringan; bunga cabai mudah rontok.",
            "Kekurangan <strong>Kalium (K)</strong> saat fase berbunga/berbuah lebat.",
            "Berikan <strong>POC 2 dosis generatif (3 sdm / 1 L air)</strong> tiap 7–10 hari pagi hari untuk menyuplai Kalium kulit pisang."
          ],
          [
            "<strong>Daun muda pucat kekuningan, tetapi tulang daunnya tetap hijau gelap</strong> membentuk pola jaring.",
            "Kekurangan <strong>Magnesium (Mg) / Zat Besi</strong> (biasanya karena tanah terlalu asam atau terlalu basah).",
            "Kurangi penyiraman berlebih, tabur <strong>tepung cangkang telur</strong> untuk menetralkan pH tanah, dan kocor POC 2."
          ],
          [
            "<strong>Daun pucuk hijau sangat gelap, tebal kaku, dan melengkung ke bawah</strong> (bukan ke atas seperti hama).",
            "<strong>Kelebihan Nitrogen / Overdosis POC</strong> (terlalu pekat atau terlalu sering dikocor).",
            "Hentikan semua pupuk POC selama 2 minggu; siram rutin pakai <strong>air Tirtanadi endapan + aerator batu</strong> untuk membilas sisa pekat."
          ]
        ]
      },
      {
        "heading": "2. Cara Cepat Membedakan Masalah Nutrisi vs Serangan Hama",
        "type": "list",
        "items": [
          "<strong>Pola simetris &amp; bertahap = Nutrisi / Air:</strong> Gangguan nutrisi muncul perlahan dan polanya merata (misalnya seluruh daun paling bawah menguning bersamaan).",
          "<strong>Pola acak &amp; melengkung ke atas = Hama:</strong> Jika daun muda tiba-tiba mengeriting melengkung ke atas seperti sendok, berlubang, atau ada bercak keperakan di balik daun, penyebabnya adalah <strong>Tungau, Thrips, atau Ulat</strong>."
        ]
      }
    ]
  },
  {
    "id": "penyegaran-media-tanam-bekas",
    "title": "Menyegarkan & Menetralkan Media Tanah Bekas Tanam di Pot (100% Organik)",
    "sourceFile": "Catatan Kebun — Menyegarkan Media Tanah Bekas Tanam Pot.txt",
    "category": "pupuk",
    "categoryLabel": "Pupuk, Media & Tanah",
    "icon": "♻️",
    "summary": "Cara mengolah kembali tanah pot bekas pakai agar gembur, netral pH-nya, dan subur kembali menggunakan matahari, tepung cangkang telur, kompos, & cacing tanah.",
    "tags": [
      "tanah bekas",
      "media bekas",
      "menyegarkan tanah",
      "menetralkan ph",
      "tanah asam",
      "tanah bantat",
      "cangkang telur",
      "sekam bakar",
      "cacing tanah"
    ],
    "sections": [
      {
        "heading": "1. Mengapa Tanah Pot Bekas Perlu Disegarkan Sebelum Tanam Baru?",
        "type": "list",
        "items": [
          "<strong>Media memadat &amp; kehabisan humus:</strong> Setelah berbulan-bulan disiram setiap sore di teras lantai 2, butiran tanah halus turun ke bawah dan rongga udara menyempit.",
          "<strong>Tanah cenderung menjadi lebih asam:</strong> Sisa pelapukan akar lama dan pemberian POC berulang membuat pH media agak turun sehingga penyerapan Kalsium dan Magnesium pada bibit baru kurang maksimal."
        ]
      },
      {
        "heading": "2. Langkah Mengolah Kembali Media Tanah Bekas (4 Tahap)",
        "type": "steps",
        "items": [
          "<strong>Jemur &amp; Angin-Anginkan Tanah Lama (2–3 Hari):</strong> Keluarkan tanah bekas dari pot, bersihkan sisa potongan akar tua, lalu hampar di atas alas/karung di bawah sinar matahari teras selama <strong>2–3 hari</strong> untuk mensterilkan telur hama dan spora jamur.",
          "<strong>Netralkan Keasaman dengan Tepung Cangkang Telur:</strong> Campurkan <strong>2–3 sdm tepung cangkang telur halus</strong> ke dalam tumpukan tanah lama sebagai sumber Kalsium Karbonat alami untuk mengembalikan pH tanah ke kisaran netral.",
          "<strong>Campur Ulang Bahan Poros (Rasio 2 : 1 : 1):</strong> Aduk rata <strong>2 bagian tanah lama</strong> yang sudah dijemur + <strong>1 bagian kompos matang ember bertutup</strong> + <strong>1 bagian sekam bakar baru</strong>.",
          "<strong>Masukkan ke Pot, Siram Air Beroksigen &amp; Lepas Cacing Tanah:</strong> Isi kembali pot, siram dengan <strong>air Tirtanadi endapan + aerator batu</strong> hingga lembap gembur, masukkan <strong>cacing tanah</strong> (4–6 ekor untuk Pot Besar; 2–3 ekor untuk Pot Sedang), tutup mulsa, dan diamkan 3–5 hari sebelum menanam bibit baru."
        ]
      }
    ]
  },
  {
    "id": "zinnia-pendamping-cabai",
    "title": "Manfaat Menaruh Pot Bunga Zinnia di Dekat Pohon Cabai (Companion Planting)",
    "sourceFile": "Catatan Kebun — Sinergi Bunga Zinnia & Pohon Cabai di Teras.txt",
    "category": "matahari",
    "categoryLabel": "Matahari, Pot & Jadwal",
    "icon": "🦋",
    "summary": "Keuntungan ekologis meletakkan pot Zinnia berdampingan dengan pot cabai di teras lantai 2: mengundang penyerbuk, predator kutu daun, & alarm dini jamur.",
    "tags": [
      "companion planting",
      "tanaman pendamping",
      "zinnia dan cabai",
      "lebah penyerbuk",
      "predator alami",
      "kepik",
      "ladybug",
      "alarm jamur",
      "teras lantai 2"
    ],
    "sections": [
      {
        "heading": "1. Tiga Manfaat Utama Sinergi Zinnia & Cabai di Teras Lantai 2",
        "type": "list",
        "items": [
          "<strong>Mengundang Serangga Penyerbuk Naik ke Lantai 2:</strong> Warna mahkota bunga Zinnia yang cerah menyala (merah, oranye, kuning, pink) berfungsi seperti mercusuar alami yang menarik lebah kecil dan kupu-kupu naik ke teras lantai 2, sehingga penyerbukan bunga cabai di sebelahnya ikut terbantu dan buah cabai tumbuh lebih lurus berisi.",
          "<strong>Mengundang Predator Alami Kutu Daun &amp; Thrips:</strong> Kepala bunga Zinnia kaya akan serbuk sari dan nektar yang disukai <strong>kepik (<em>ladybug</em>)</strong> dan lalat bunga (<em>hoverfly</em>). Kedua serangga sahabat kebun ini adalah pemangsa rakus kutu daun dan thrips yang sering menyerang pucuk cabai.",
          "<strong>Tanaman Alarm Dini Jamur Putih Tepung (<em>Early Warning</em>):</strong> Karena daun Zinnia berbulu kasar, Zinnia lebih cepat menunjukkan gejala awal <strong>Jamur Putih Tepung (<em>Powdery Mildew</em>)</strong> dibanding pohon cabai. Begitu terlihat bercak putih awal di daun tua Zinnia, kamu langsung mendapat sinyal bahwa kelembapan teras sedang tinggi sehingga bisa segera memangkas daun rimbun dan menyemprot pencegahan ke pot cabai."
        ]
      },
      {
        "heading": "2. Aturan Jarak Penempatan Pot Zinnia & Cabai",
        "type": "list",
        "items": [
          "<strong>Beri jarak antar-daun minimal 15–25 cm:</strong> Jangan menempelkan daun Zinnia langsung bersentuhan dengan daun cabai agar aliran angin tetap bebas melewati sela-sela kedua pot dan spora jamur tidak mudah berpindah lewat sentuhan daun."
        ]
      }
    ]
  }
];

const SUN_CALENDAR = [
  {
    "month": "Januari",
    "dir": "SELATAN",
    "angle": "63° – 69°",
    "status": "OPTIMAL",
    "desc": "Sinar miring masuk jauh ke bawah atap dari sisi Selatan (Full Sun 6+ jam). Geser pot ke bibir teras Selatan."
  },
  {
    "month": "Februari",
    "dir": "SELATAN",
    "angle": "69° – 78°",
    "status": "SANGAT BAIK",
    "desc": "Sinar masih menembus masuk cukup dalam dari sisi Selatan. Waktu pas menambah lapisan kompos ampas POC."
  },
  {
    "month": "Maret",
    "dir": "SELATAN → ZENITH",
    "angle": "78° – 90°",
    "status": "TRANSISI",
    "desc": "Tegak lurus di atas kepala sekitar 29–30 Maret; mulai terhalang atap seng saat tengah hari (11.00–14.00)."
  },
  {
    "month": "April",
    "dir": "UTARA",
    "angle": "89° – 78°",
    "status": "BERGESER UTARA",
    "desc": "Sinar siang mulai condong ke Utara dan terhalang atap jika sisi Utara tertutup."
  },
  {
    "month": "Mei",
    "dir": "UTARA",
    "angle": "78° – 71°",
    "status": "TEDUH SIANG",
    "desc": "Sinar datang dari Utara; teras Selatan hanya mendapat cahaya pantulan & sinar pagi/sore samping."
  },
  {
    "month": "Juni",
    "dir": "UTARA MAKSIMUM",
    "angle": "~70°",
    "status": "TITIK BALIK UTARA",
    "desc": "Puncak condong ke Utara (~21 Juni). Bagian dalam teras cenderung teduh; geser pot ke sisi paling terang."
  },
  {
    "month": "Juli",
    "dir": "UTARA",
    "angle": "70° – 75°",
    "status": "TEDUH SIANG",
    "desc": "Matahari masih di belahan Utara; sinar masuk langsung terbatas pada pagi dan sore hari."
  },
  {
    "month": "Agustus",
    "dir": "UTARA",
    "angle": "75° – 85°",
    "status": "MENDEKAT MEDAN",
    "desc": "Sudut sinar mulai meninggi mendekati Medan. Mulai persiapan akhir Agustus untuk semai utama cabai."
  },
  {
    "month": "September",
    "dir": "UTARA → ZENITH → SELATAN",
    "angle": "85° – 90° → 83°",
    "status": "TITIK BALIK SELATAN",
    "desc": "Tegak lurus ~13–14 Sept, lalu mulai condong ke Selatan di paruh akhir bulan. Waktu ideal semai cabai."
  },
  {
    "month": "Oktober",
    "dir": "SELATAN",
    "angle": "83° – 72°",
    "status": "MULAI OPTIMAL",
    "desc": "Sinar mulai masuk menyamping dari arah Selatan ke bawah atap. Waktu ideal semai Zinnia & pindah pot ke sisi Selatan."
  },
  {
    "month": "November",
    "dir": "SELATAN",
    "angle": "72° – 64°",
    "status": "SANGAT OPTIMAL",
    "desc": "Sinar miring dalam dari Selatan menyinari pot penuh; atap seng melindungi dari hujan lebat Medan."
  },
  {
    "month": "Desember",
    "dir": "SELATAN MAKSIMUM",
    "angle": "~63°",
    "status": "PUNCAK SINAR SELATAN",
    "desc": "Puncak kemiringan Selatan (~21–22 Des). Jangkauan sinar masuk paling dalam ke teras lantai 2."
  }
];

const EGGSHELL_SCHEDULE = {
  "2026": [
    {
      "monthIndex": 0,
      "month": "Januari",
      "sat1": 24,
      "sat2": 31,
      "label": "Sabtu, 24 & 31 Januari 2026"
    },
    {
      "monthIndex": 1,
      "month": "Februari",
      "sat1": 21,
      "sat2": 28,
      "label": "Sabtu, 21 & 28 Februari 2026"
    },
    {
      "monthIndex": 2,
      "month": "Maret",
      "sat1": 21,
      "sat2": 28,
      "label": "Sabtu, 21 & 28 Maret 2026"
    },
    {
      "monthIndex": 3,
      "month": "April",
      "sat1": 18,
      "sat2": 25,
      "label": "Sabtu, 18 & 25 April 2026"
    },
    {
      "monthIndex": 4,
      "month": "Mei",
      "sat1": 23,
      "sat2": 30,
      "label": "Sabtu, 23 & 30 Mei 2026"
    },
    {
      "monthIndex": 5,
      "month": "Juni",
      "sat1": 20,
      "sat2": 27,
      "label": "Sabtu, 20 & 27 Juni 2026"
    },
    {
      "monthIndex": 6,
      "month": "Juli",
      "sat1": 18,
      "sat2": 25,
      "label": "Sabtu, 18 & 25 Juli 2026"
    },
    {
      "monthIndex": 7,
      "month": "Agustus",
      "sat1": 22,
      "sat2": 29,
      "label": "Sabtu, 22 & 29 Agustus 2026"
    },
    {
      "monthIndex": 8,
      "month": "September",
      "sat1": 19,
      "sat2": 26,
      "label": "Sabtu, 19 & 26 September 2026"
    },
    {
      "monthIndex": 9,
      "month": "Oktober",
      "sat1": 24,
      "sat2": 31,
      "label": "Sabtu, 24 & 31 Oktober 2026"
    },
    {
      "monthIndex": 10,
      "month": "November",
      "sat1": 21,
      "sat2": 28,
      "label": "Sabtu, 21 & 28 November 2026"
    },
    {
      "monthIndex": 11,
      "month": "Desember",
      "sat1": 19,
      "sat2": 26,
      "label": "Sabtu, 19 & 26 Desember 2026"
    }
  ],
  "2027": [
    {
      "monthIndex": 0,
      "month": "Januari",
      "sat1": 23,
      "sat2": 30,
      "label": "Sabtu, 23 & 30 Januari 2027"
    },
    {
      "monthIndex": 1,
      "month": "Februari",
      "sat1": 20,
      "sat2": 27,
      "label": "Sabtu, 20 & 27 Februari 2027"
    },
    {
      "monthIndex": 2,
      "month": "Maret",
      "sat1": 20,
      "sat2": 27,
      "label": "Sabtu, 20 & 27 Maret 2027"
    },
    {
      "monthIndex": 3,
      "month": "April",
      "sat1": 17,
      "sat2": 24,
      "label": "Sabtu, 17 & 24 April 2027"
    },
    {
      "monthIndex": 4,
      "month": "Mei",
      "sat1": 22,
      "sat2": 29,
      "label": "Sabtu, 22 & 29 Mei 2027"
    },
    {
      "monthIndex": 5,
      "month": "Juni",
      "sat1": 19,
      "sat2": 26,
      "label": "Sabtu, 19 & 26 Juni 2027"
    },
    {
      "monthIndex": 6,
      "month": "Juli",
      "sat1": 24,
      "sat2": 31,
      "label": "Sabtu, 24 & 31 Juli 2027"
    },
    {
      "monthIndex": 7,
      "month": "Agustus",
      "sat1": 21,
      "sat2": 28,
      "label": "Sabtu, 21 & 28 Agustus 2027"
    },
    {
      "monthIndex": 8,
      "month": "September",
      "sat1": 18,
      "sat2": 25,
      "label": "Sabtu, 18 & 25 September 2027"
    },
    {
      "monthIndex": 9,
      "month": "Oktober",
      "sat1": 23,
      "sat2": 30,
      "label": "Sabtu, 23 & 30 Oktober 2027"
    },
    {
      "monthIndex": 10,
      "month": "November",
      "sat1": 20,
      "sat2": 27,
      "label": "Sabtu, 20 & 27 November 2027"
    },
    {
      "monthIndex": 11,
      "month": "Desember",
      "sat1": 18,
      "sat2": 25,
      "label": "Sabtu, 18 & 25 Desember 2027"
    }
  ]
};
