/* =====================================================================
   DATA HARGA — Jejak Kelana Bhumi
   Sumber: "Harga Hotel JKB Des 2026 – Apr 2027" (22 Des 2026) dan
   Rate List transportasi JKB.
   Semua angka hotel: SAR per kamar per malam, sudah termasuk pajak.
   Kalau harga berubah, cukup edit file ini lalu push.

   Format periode hotel:
   [mulai, selesai, makan, double, triple, quad, paketMalam]
     - mulai/selesai: tanggal check-in malam pertama / tanggal check-out
     - makan: 'FB' full board, 'RO' room only, 'IS' iftar & sahur
     - paketMalam: isi angka (mis. 10) kalau baris itu harga paket total

   Jarak hotel (jarak, dalam meter): diukur di Google Maps, Des 2026, dibulatkan.
     - Makkah ke King Abdulaziz Gate, Madinah ke tepi pelataran payung Masjid Nabawi
     - mobil: true = jarak naik kendaraan, bukan jalan kaki
     - null = belum ada, gak ditampilin
     - Emaar Royal: perkiraan lewat pintu yang ke arah masjid, bukan rute Google Maps
   ===================================================================== */

/* Kurs cadangan, dipakai kalau kurs harian gagal dimuat (lihat JKBHitung.kurs di hitung.js) */
var JKB_KURS = { sar: 5108, usd: 18490, tanggal: 'Des 2026' };
var JKB_KURS_URL = 'https://jkb-kurs.ganendrabn.workers.dev/';

/* Visa umroh, harga jual USD per orang.
   Tier: 10 orang ke atas USD 130, di bawah 10 orang USD 133. */
var JKB_VISA = [{ min: 10, usd: 130 }, { min: 1, usd: 133 }];

/* Siskopatuh, harga jual Rupiah per orang */
var JKB_SISKO = 100000;

var JKB_HOTEL = [
  // ---------------- MAKKAH ----------------
  { id: 'emaar-grand', nama: 'Emaar Grand', kota: 'mak', jarak: 1000,
    catatan: { id: 'Tersedia Junior Suite di musim Ramadan.', en: 'Junior Suite available in Ramadan.' },
    p: [['2026-12-10','2027-01-21','FB',1020,1090,1165],['2027-01-21','2027-02-07','FB',715,785,855],
        ['2027-02-08','2027-02-13','IS',650,775,900],['2027-02-14','2027-02-26','IS',725,850,975],
        ['2027-02-27','2027-03-09','IS',16250,17825,19400,10],
        ['2027-03-09','2027-03-15','FB',385,440,495],['2027-03-15','2027-04-22','FB',370,425,480]] },
  { id: 'emaar-al-manar', nama: 'Emaar Al Manar', kota: 'mak', jarak: 950,
    p: [['2026-12-10','2027-01-21','FB',940,1010,1080],['2027-01-21','2027-02-07','FB',630,700,770],
        ['2027-02-08','2027-02-13','IS',625,750,875],['2027-02-14','2027-02-26','IS',675,800,925],
        ['2027-02-27','2027-03-09','IS',15350,16700,18050,10],
        ['2027-03-09','2027-03-15','FB',370,420,470],['2027-03-15','2027-04-22','FB',350,400,450]] },
  { id: 'emaar-andalusia', nama: 'Emaar Andalusia', kota: 'mak', jarak: 750,
    p: [['2026-12-10','2027-01-21','FB',940,1010,1080],['2027-01-21','2027-02-07','FB',630,700,770],
        ['2027-02-08','2027-02-13','IS',640,740,840],['2027-02-14','2027-02-26','IS',690,790,890],
        ['2027-02-27','2027-03-09','IS',15800,17150,18500,10],
        ['2027-03-09','2027-03-15','FB',370,420,470],['2027-03-15','2027-04-22','FB',350,400,450]] },
  { id: 'worth-elite', nama: 'Worth Elite', kota: 'mak', jarak: 750,
    p: [['2026-12-10','2027-01-21','RO',680,695,710],['2027-01-21','2027-02-07','RO',500,515,530],
        ['2027-03-09','2027-03-15','RO',340,350,360],['2027-03-15','2027-04-22','RO',320,330,340]] },
  { id: 'emaar-khalil', nama: 'Emaar Khalil', kota: 'mak', jarak: 850,
    p: [['2026-12-10','2027-01-21','FB',645,715,785],['2027-01-21','2027-02-07','FB',510,580,650],
        ['2027-03-09','2027-03-15','RO',250,260,270],['2027-03-15','2027-04-22','RO',230,240,250]] },
  { id: 'emaar-elite-makkah', nama: 'Emaar Elite Makkah', kota: 'mak', jarak: 1400,
    p: [['2026-12-10','2027-01-21','FB',440,505,570],['2027-01-21','2027-02-07','FB',315,380,445]] },
  { id: 'emaar-dewan-al-sud', nama: 'Emaar Dewan Al Sud', kota: 'mak', jarak: 1400,
    p: [['2026-12-10','2027-01-21','RO',350,350,350],['2027-01-21','2027-02-07','RO',255,255,255],
        ['2027-03-09','2027-03-15','RO',190,190,190],['2027-03-15','2027-04-22','RO',170,170,170]] },
  { id: 'emaar-afaq-al-sud', nama: 'Emaar Afaq Al Sud', kota: 'mak', jarak: 1000,
    p: [['2026-12-10','2027-01-21','RO',350,350,350],['2027-01-21','2027-02-07','RO',255,255,255],
        ['2027-03-09','2027-03-15','RO',190,190,190],['2027-03-15','2027-04-22','RO',170,170,170]] },
  { id: 'osturat-emaar', nama: 'Osturat Emaar', kota: 'mak', jarak: 5900, mobil: true,
    p: [['2026-12-10','2027-01-21','RO',240,240,240],['2027-01-21','2027-02-07','RO',170,170,170],
        ['2027-03-09','2027-03-15','RO',160,160,160],['2027-03-15','2027-04-22','RO',140,140,140]] },
  { id: 'emaar-international', nama: 'Emaar International', kota: 'mak', jarak: 7500, mobil: true,
    p: [['2026-12-10','2027-01-21','RO',200,200,200],['2027-01-21','2027-02-07','RO',165,165,165],
        ['2027-03-09','2027-03-15','RO',150,150,150],['2027-03-15','2027-04-22','RO',140,140,140]] },
  { id: 'emaar-al-legend', nama: 'Emaar Al Legend', kota: 'mak', jarak: 10500, mobil: true,
    p: [['2026-12-10','2027-01-21','RO',215,215,215],['2027-01-21','2027-02-07','RO',150,150,150],
        ['2027-03-09','2027-03-15','RO',160,160,160],['2027-03-15','2027-04-22','RO',140,140,140]] },
  { id: 'emaar-al-noor', nama: 'Emaar Al Noor', kota: 'mak', jarak: 6700, mobil: true,
    catatan: { id: 'Kamar suite (Deluxe sampai Suite 3 BR) tersedia di musim Syawal, mulai SAR 160.', en: 'Suites (Deluxe to 3-BR Suite) available in Syawal, from SAR 160.' },
    p: [['2026-12-10','2027-01-21','RO',230,230,230],['2027-01-21','2027-02-07','RO',165,165,165],
        ['2027-03-09','2027-03-15','RO',160,160,160],['2027-03-15','2027-04-22','RO',140,140,140]] },

  // ---------------- MADINAH ----------------
  { id: 'emaar-elite-madinah', nama: 'Emaar Elite', kota: 'mad', jarak: 120,
    p: [['2026-12-15','2027-01-09','FB',1225,1375,1525],['2027-01-09','2027-02-08','FB',900,1000,1100],
        ['2027-02-08','2027-02-23','FB',800,900,1000],['2027-02-23','2027-02-27','FB',4600,5200,5800,4],
        ['2027-02-27','2027-03-04','FB',1000,1150,1300],['2027-03-04','2027-03-09','FB',1050,1200,1350],
        ['2027-02-27','2027-03-09','FB',10000,11500,13000,10],
        ['2027-03-09','2027-03-18','FB',700,775,850],['2027-03-18','2027-04-08','FB',600,675,750]] },
  { id: 'emaar-al-mektan', nama: 'Emaar Al Mektan', kota: 'mad', jarak: 300,
    catatan: { id: 'Ada pilihan Deluxe, Family dan Royal Suite.', en: 'Deluxe, Family and Royal Suites available.' },
    p: [['2026-12-15','2027-01-09','FB',1225,1375,1525],['2027-01-09','2027-02-08','FB',900,1000,1100],
        ['2027-02-08','2027-02-23','FB',750,870,990],['2027-02-23','2027-02-27','FB',4400,5000,5600,4],
        ['2027-02-27','2027-03-04','FB',950,1100,1250],['2027-03-04','2027-03-09','FB',1000,1150,1300],
        ['2027-02-27','2027-03-09','FB',9500,11000,12500,10],
        ['2027-03-09','2027-03-18','FB',700,775,850],['2027-03-18','2027-04-08','FB',600,650,700]] },
  { id: 'worth-tharawat', nama: 'Worth Tharawat', kota: 'mad', jarak: 700,
    p: [['2026-12-15','2027-01-09','FB',950,1050,1150],['2027-01-09','2027-02-08','FB',850,950,1050],
        ['2027-02-08','2027-02-23','FB',700,820,940],['2027-02-23','2027-02-27','FB',4200,4800,5400,4],
        ['2027-02-27','2027-03-04','FB',900,1050,1200],['2027-03-04','2027-03-09','FB',950,1100,1250],
        ['2027-02-27','2027-03-09','FB',9000,10500,12000,10],
        ['2027-03-09','2027-03-18','FB',650,725,800],['2027-03-18','2027-04-08','FB',550,625,700]] },
  { id: 'worth-zood', nama: 'Worth Zood', kota: 'mad', jarak: 650,
    p: [['2027-02-08','2027-02-23','FB',700,820,940],['2027-02-23','2027-02-27','FB',4200,4800,5400,4],
        ['2027-02-27','2027-03-04','FB',900,1050,1200],['2027-03-04','2027-03-09','FB',950,1100,1250],
        ['2027-02-27','2027-03-09','FB',9000,10500,12000,10],
        ['2027-03-09','2027-03-18','FB',650,725,800],['2027-03-18','2027-04-08','FB',550,625,700]] },
  { id: 'peninsula-worth', nama: 'Peninsula Worth', kota: 'mad', jarak: 450,
    p: [['2026-12-15','2027-01-09','FB',1350,1500,1650],['2027-01-09','2027-02-08','FB',1050,1200,1350],
        ['2027-02-08','2027-02-23','FB',1000,1200,1400],['2027-02-23','2027-02-27','FB',1550,1800,2050],
        ['2027-02-27','2027-03-04','FB',1550,1750,1950],['2027-03-04','2027-03-09','FB',1550,1800,2050],
        ['2027-03-09','2027-03-18','FB',900,1000,1100],['2027-03-18','2027-04-08','FB',700,800,900]] },
  { id: 'emaar-royal', nama: 'Emaar Royal', kota: 'mad', jarak: 300,
    p: [['2026-12-15','2027-01-09','FB',1250,1400,1550],['2027-01-09','2027-02-08','FB',925,1025,1125],
        ['2027-02-08','2027-02-23','FB',850,1000,1150],['2027-02-23','2027-02-27','FB',5600,6400,7200,4],
        ['2027-02-27','2027-03-04','FB',1300,1500,1700],['2027-03-04','2027-03-09','FB',1350,1550,1750],
        ['2027-02-27','2027-03-09','FB',12500,14500,16500,10],
        ['2027-03-09','2027-03-18','FB',750,850,950],['2027-03-18','2027-04-08','FB',650,750,850]] },
  { id: 'emaar-taibah', nama: 'Emaar Taibah', kota: 'mad', jarak: 500, min25: true,
    catatan: { id: 'Ramadan dan Syawal minimal 25 orang.', en: 'Minimum 25 guests in Ramadan and Syawal.' },
    p: [['2026-12-15','2027-01-09','FB',750,850,950],['2027-01-09','2027-02-08','FB',620,680,740],
        ['2027-02-08','2027-02-23','FB',690,760,830],['2027-02-23','2027-02-27','FB',3200,3400,3600,4],
        ['2027-02-27','2027-03-09','FB',5150,5800,6450,10],
        ['2027-03-09','2027-03-18','FB',560,615,670],['2027-03-18','2027-04-08','FB',510,565,620]] }
];

/* Transportasi: SAR per kendaraan, sekali jalan.
   Tiap pemakaian dihitung JKB_JAM_DASAR jam. Lewat dari itu kena JKB_TAMBAHAN_JAM per kendaraan per jam.
   Jemput di bandara Madinah kena JKB_PARKIR_MADINAH per mobil. */
var JKB_JAM_DASAR = 2.5;
var JKB_PARKIR_MADINAH = 90;
var JKB_KENDARAAN = [
  { k: 'car', nama: 'Sedan', kursi: 4 }, { k: 'hiace', nama: 'Hiace', kursi: 11 },
  { k: 'gmc', nama: 'GMC', kursi: 7 }, { k: 'starex', nama: 'Staria / Starex', kursi: 7 },
  { k: 'staria', nama: 'Staria / Starex', kursi: 7 }, { k: 'coaster', nama: 'Coaster', kursi: 17 }
];
/* Tarif: tabel 17 Sep 2026, sama untuk dua arah. Coaster dan Thaif gak ada di tabel itu, pakai tarif lama, hitungan jamnya sama (Ganen, 27 Des 2026).
   urutan harga: car, hiace, gmc, starex, staria, coaster */
var JKB_TAMBAHAN_JAM = [70,120,150,100,100,150];
var JKB_RUTE = [
  { k: 'jed_jedH',  id: 'Bandara Jeddah ke hotel Jeddah', en: 'Jeddah Airport to Jeddah hotel', r: [180,280,300,200,200,400] },
  { k: 'jed_mak',   id: 'Bandara Jeddah ke hotel Makkah', en: 'Jeddah Airport to Makkah hotel', r: [240,400,400,300,300,600] },
  { k: 'jed_mad',   id: 'Bandara Jeddah ke hotel Madinah', en: 'Jeddah Airport to Madinah hotel', r: [580,750,900,650,650,950] },
  { k: 'mad_jed',   id: 'Hotel Madinah ke Bandara Jeddah', en: 'Madinah hotel to Jeddah Airport', r: [580,750,900,650,650,850] },
  { k: 'mak_jed',   id: 'Hotel Makkah ke Bandara Jeddah', en: 'Makkah hotel to Jeddah Airport', r: [240,400,400,300,300,450] },
  { k: 'madAp_mad', id: 'Bandara Madinah ke hotel Madinah', en: 'Madinah Airport to Madinah hotel', r: [150,300,275,225,225,450] },
  { k: 'mad_madAp', id: 'Hotel Madinah ke Bandara Madinah', en: 'Madinah hotel to Madinah Airport', r: [150,300,275,225,225,350] },
  { k: 'mak_mad',   id: 'Hotel Makkah ke hotel Madinah', en: 'Makkah hotel to Madinah hotel', r: [580,750,900,650,650,850] },
  { k: 'mad_mak',   id: 'Hotel Madinah ke hotel Makkah', en: 'Madinah hotel to Makkah hotel', r: [580,750,900,650,650,850] },
  { k: 'zMak',      id: 'Ziarah Makkah', en: 'Makkah ziyarah', r: [280,350,350,300,300,500] },
  { k: 'zMad',      id: 'Ziarah Madinah', en: 'Madinah ziyarah', r: [280,350,350,300,300,450] },
  { k: 'mak_taif',  id: 'Makkah ke Thaif, pulang-pergi', en: 'Makkah to Taif, return', r: [500,650,950,550,550,950] },
  { k: 'jed_taif',  id: 'Jeddah ke Thaif, pulang-pergi', en: 'Jeddah to Taif, return', r: [500,650,950,550,550,950] },
  { k: 'mak_st',    id: 'Hotel Makkah ke stasiun kereta', en: 'Makkah hotel to train station', r: [150,250,280,220,220,350] },
  { k: 'mad_st',    id: 'Hotel Madinah ke stasiun kereta', en: 'Madinah hotel to train station', r: [150,250,280,220,220,350] }
];

/* Tempat ziarah per kota, urut sesuai jalurnya. Sudah dicek Ganen, 27 Des 2026.
   Ganti, tambah, atau hapus baris di sini, daftar dan petanya ikut berubah.
   p: [bujur, lintang]. Titik kebun kurma cuma kira-kira, karena kebunnya bisa beda-beda. */
var JKB_ZIARAH = {
  zMak: [
    { id: ['Jabal Tsur', 'Gua tempat Nabi berlindung sebelum hijrah'], en: ['Jabal Thawr', 'The cave where the Prophet sheltered before the Hijrah'], p: [39.8497, 21.3772] },
    { id: ['Arafah & Jabal Rahmah', 'Tempat wukuf waktu haji'], en: ['Arafat & Jabal Rahmah', 'Where pilgrims stand during Hajj'], p: [39.9841, 21.3549] },
    { id: ['Muzdalifah & Mina', 'Dilewati dari mobil'], en: ['Muzdalifah & Mina', 'Seen from the car'], p: [39.9250, 21.3950] },
    { id: ['Jabal Nur', 'Ada Gua Hira, tempat wahyu pertama turun'], en: ['Jabal al-Nour', 'Home of the Cave of Hira, where the first revelation came down'], p: [39.8592, 21.4575] }
  ],
  zMad: [
    { id: ['Masjid Quba', 'Masjid pertama yang dibangun Nabi'], en: ['Quba Mosque', 'The first mosque built by the Prophet'], p: [39.6173, 24.4393] },
    { id: ['Kebun kurma', 'Lihat kebunnya, sekalian belanja'], en: ['Date farm', 'See the farm and shop for dates'], p: [39.6330, 24.4300] },
    { id: ['Jabal Uhud', 'Lokasi Perang Uhud dan makam Sayyidina Hamzah'], en: ['Mount Uhud', 'Site of the Battle of Uhud and the grave of Hamzah'], p: [39.6117, 24.5033] },
    { id: ['Masjid Qiblatain', 'Tempat arah kiblat pindah ke Ka\'bah'], en: ['Qiblatain Mosque', 'Where the qibla changed to the Kaaba'], p: [39.5789, 24.4842] }
  ]
};
