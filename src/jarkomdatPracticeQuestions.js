export const jarkomdatPracticeQuestions = [
  {
    "category": "IP ADDRESS",
    "q": "Sebuah host memiliki alamat 172.16.10.1/16 (Class B). Berapa network address dan broadcast address jaringan tempat host tersebut berada?",
    "options": [
      "Network 172.16.10.0 dan broadcast 172.16.10.255",
      "Network 172.0.0.0 dan broadcast 172.255.255.255",
      "Network 172.16.0.0 dan broadcast 172.16.255.255",
      "Network 172.16.0.1 dan broadcast 172.16.255.254"
    ],
    "answer": 2,
    "explanation": "Mask /16 berarti 16 bit pertama adalah network. Semua bit host (16 bit terakhir) diubah ke 0 untuk network address (172.16.0.0) dan ke 1 untuk broadcast (172.16.255.255). Jumlah host valid 2^16 - 2 = 65534."
  },
  {
    "category": "IP ADDRESS",
    "q": "Sebuah departemen membutuhkan 28 alamat host. Prefix subnet manakah yang paling efisien tetapi tetap mencukupi?",
    "options": [
      "/26",
      "/28",
      "/29",
      "/27"
    ],
    "answer": 3,
    "explanation": "Jumlah host valid = 2^n - 2, n = jumlah bit host. /27 punya 5 bit host, jadi 2^5 - 2 = 30 host. Cukup untuk 28 host dan paling hemat."
  },
  {
    "category": "IP ADDRESS",
    "q": "Blok 10.10.10.0/24 akan dibagi dengan VLSM untuk Subnet X (100 host), Subnet Y (50 host), dan Subnet Z (20 host). Alokasi dilakukan dari kebutuhan host terbesar dan berurutan. Berapa network address Subnet Y?",
    "options": [
      "10.10.10.128/26",
      "10.10.10.100/26",
      "10.10.10.128/25",
      "10.10.10.192/26"
    ],
    "answer": 0,
    "explanation": "X butuh 100 host jadi /25 (126 host), dapat 10.10.10.0/25 (alamat 0 sampai 127). Y butuh 50 host jadi /26 (62 host), mulai dari alamat bebas berikutnya yaitu 10.10.10.128/26 (128 sampai 191). Z butuh 20 host jadi /27, mulai 10.10.10.192/27."
  },
  {
    "category": "IP ADDRESS",
    "q": "Host 192.168.5.77/26. Berapa network address dan broadcast address subnet host tersebut?",
    "options": [
      "Network 192.168.5.0, broadcast 192.168.5.63",
      "Network 192.168.5.64, broadcast 192.168.5.127",
      "Network 192.168.5.64, broadcast 192.168.5.255",
      "Network 192.168.5.77, broadcast 192.168.5.127"
    ],
    "answer": 1,
    "explanation": "Mask /26 punya ukuran blok 64 (0, 64, 128, 192). 77 berada di blok 64 sampai 127, jadi network 192.168.5.64 dan broadcast 192.168.5.127."
  },
  {
    "category": "IP ADDRESS",
    "q": "Pada hasil capture, field Protocol di header IPv4 bernilai 17. Apa artinya?",
    "options": [
      "Payload berisi pesan ICMP",
      "Payload berisi segmen TCP",
      "Payload berisi datagram UDP",
      "Payload berisi pesan IGMP"
    ],
    "answer": 2,
    "explanation": "Field Protocol menunjukkan protokol lapisan atas yang memproses data. Nilai 6 = TCP, 17 = UDP, 1 = ICMP."
  },
  {
    "category": "IP ADDRESS",
    "q": "Sebuah paket dikirim dari Host A dengan TTL awal 255 dan melewati 3 router sebelum sampai di Host B. Berapa nilai TTL ketika paket tiba di Host B?",
    "options": [
      "255",
      "252",
      "253",
      "258"
    ],
    "answer": 1,
    "explanation": "Setiap router mengurangi TTL sebanyak 1. Setelah 3 router: 255 - 3 = 252. Jika TTL mencapai 0, paket dibuang."
  },
  {
    "category": "IP ADDRESS",
    "q": "Paket 3000 byte harus melewati link dengan batas ukuran 1500 byte sehingga dipecah menjadi beberapa fragmen. Field header IPv4 apa saja yang dipakai penerima untuk menyusun ulang fragmen tersebut?",
    "options": [
      "TTL, Protocol, dan Header Checksum",
      "Identification, Flags, dan Fragment Offset",
      "Source Address, Destination Address, dan Options",
      "Version, Header Length, dan Type of Service"
    ],
    "answer": 1,
    "explanation": "Identification menandai fragmen milik paket yang sama, Flags menunjukkan masih ada fragmen lanjutan atau tidak, dan Fragment Offset menunjukkan posisi fragmen dalam paket asli."
  },
  {
    "category": "IP ADDRESS",
    "q": "Sebuah PC tidak berhasil mendapat alamat dari DHCP dan akhirnya memiliki alamat 169.254.37.8. Apa maksud alamat tersebut?",
    "options": [
      "DHCP server berhasil memberi alamat dengan lease yang sangat panjang",
      "Host memakai alamat loopback untuk menguji TCP/IP stack",
      "Host sedang memakai alamat private Class B yang diberikan ISP",
      "Host gagal mendapat alamat otomatis lalu memakai alamat link-local sementara untuk komunikasi di segmen lokal"
    ],
    "answer": 3,
    "explanation": "Blok 169.254.0.0/16 adalah alamat link-local. Host memakainya sementara bila gagal mendapat alamat secara otomatis, hanya untuk komunikasi di segmen yang sama."
  },
  {
    "category": "IP ADDRESS",
    "q": "Manakah alamat berikut yang termasuk alamat private (RFC 1918)?",
    "options": [
      "172.20.5.9",
      "172.32.1.1",
      "192.169.1.1",
      "11.0.0.1"
    ],
    "answer": 0,
    "explanation": "Rentang private: 10.0.0.0 sampai 10.255.255.255, 172.16.0.0 sampai 172.31.255.255, dan 192.168.0.0 sampai 192.168.255.255. 172.20.5.9 berada di rentang 172.16 sampai 172.31."
  },
  {
    "category": "IP ADDRESS",
    "q": "Pada Wireshark terlihat 4 pesan DHCP ketika klien pertama kali mendapat alamat. Urutan pesan yang benar adalah ...",
    "options": [
      "DISCOVER - REQUEST - OFFER - ACK",
      "DISCOVER - OFFER - REQUEST - ACK",
      "REQUEST - DISCOVER - ACK - OFFER",
      "OFFER - DISCOVER - ACK - REQUEST"
    ],
    "answer": 1,
    "explanation": "Discovery (klien mencari server) lalu Offer (server menawarkan konfigurasi), Request (klien meminta alamat yang ditawarkan), Acknowledgment (server mengonfirmasi)."
  },
  {
    "category": "IP ADDRESS",
    "q": "Lease DHCP sebuah klien adalah 8 jam. Perpanjangan pertama (unicast DHCP REQUEST pada 50 persen lease) tidak dijawab server. Kapan klien akan mengirim broadcast DHCP REQUEST untuk memperpanjang lease?",
    "options": [
      "Pada jam ke-4",
      "Pada jam ke-6",
      "Pada jam ke-8",
      "Pada jam ke-7"
    ],
    "answer": 3,
    "explanation": "Klien unicast REQUEST pada 50 persen lease (jam ke-4), jika gagal broadcast REQUEST pada 87,5 persen lease. 8 jam x 0,875 = 7 jam."
  },
  {
    "category": "IP ADDRESS",
    "q": "Klien berada di VLAN yang berbeda dengan DHCP Server dan router R1 harus menjadi DHCP relay agent. Perintah pada interface R1 yang menghadap klien yang tepat adalah ...",
    "options": [
      "dhcp select relay, lalu dhcp relay server-ip alamat-server",
      "dhcp select interface",
      "dhcp select global",
      "ip address dhcp-alloc"
    ],
    "answer": 0,
    "explanation": "Pada interface yang menghadap klien dipakai \"dhcp select relay\" dan \"dhcp relay server-ip\" untuk menentukan alamat DHCP server tujuan. Tentu \"dhcp enable\" harus sudah aktif secara global."
  },
  {
    "category": "IP ADDRESS",
    "q": "Admin sudah membuat ip pool dan menjalankan \"dhcp select interface\" pada GE0/0/1, tetapi klien tidak mendapat alamat sama sekali. Perintah global apa yang kemungkinan belum dijalankan?",
    "options": [
      "dhcp enable",
      "gateway-list",
      "lease unlimited",
      "ip address dhcp-alloc"
    ],
    "answer": 0,
    "explanation": "\"dhcp enable\" adalah prasyarat semua fungsi DHCP (server maupun relay). Tanpa itu konfigurasi DHCP lain tidak berlaku."
  },
  {
    "category": "IP ADDRESS",
    "q": "Dua router dihubungkan langsung oleh satu link point-to-point. Mask yang paling hemat alamat namun tetap bisa dipakai kedua router adalah ...",
    "options": [
      "/24",
      "/28",
      "/32",
      "/30"
    ],
    "answer": 3,
    "explanation": "Interkoneksi antar perangkat dianjurkan memakai mask 30 bit. /30 punya 2 alamat host valid (2^2 - 2 = 2), pas untuk dua router. (/32 dipakai untuk loopback atau alamat manajemen.)"
  },
  {
    "category": "IP ADDRESS",
    "q": "Klien yang belum punya alamat IP mengirim DHCP DISCOVER. Alamat source dan destination pada paket IP tersebut adalah ...",
    "options": [
      "Source 127.0.0.1, destination alamat DHCP server",
      "Source 0.0.0.0, destination 255.255.255.255",
      "Source 169.254.0.1, destination 224.0.0.1",
      "Source alamat DHCP server, destination 255.255.255.255"
    ],
    "answer": 1,
    "explanation": "Klien belum punya IP sehingga memakai 0.0.0.0 sebagai source, dan karena belum tahu alamat server, paket dikirim ke limited broadcast 255.255.255.255."
  },
  {
    "category": "IP ADDRESS",
    "q": "Router tidak punya rute ke jaringan tujuan paket PC. Pesan ICMP apa yang dikirim router ke pengirim?",
    "options": [
      "Echo Reply (Type 0)",
      "Echo Request (Type 8)",
      "Destination Unreachable (Type 3)",
      "Redirect (Type 5)"
    ],
    "answer": 2,
    "explanation": "Ketika perangkat tidak dapat menjangkau jaringan atau host tujuan, perangkat mengirim ICMP Destination Unreachable (Type 3, code 0 untuk Net Unreachable) ke pengirim."
  },
  {
    "category": "OSPF ROUTING",
    "q": "Perusahaan memiliki puluhan router dan sering terjadi perubahan topologi. Kenapa static route tidak lagi cocok?",
    "options": [
      "Static route tidak mendukung VLSM",
      "Static route harus dikonfigurasi dan diperbarui manual sehingga tidak scalable dan tidak otomatis menyesuaikan perubahan topologi",
      "Static route tidak dapat dipakai pada Ethernet",
      "Static route menjalankan algoritma SPF sehingga membebani CPU"
    ],
    "answer": 1,
    "explanation": "Static route dikonfigurasi manual oleh engineer. Pada jaringan besar beban konfigurasinya tinggi, dan saat ada link putus rute tidak berubah otomatis, harus diubah manual."
  },
  {
    "category": "OSPF ROUTING",
    "q": "Informasi apa yang saling ditukarkan antar router OSPF?",
    "options": [
      "Seluruh isi tabel routing secara periodik",
      "Hanya jumlah hop ke tiap jaringan",
      "Hanya default route",
      "LSA yang menggambarkan status interface router (cost, jaringan terhubung, tetangga)"
    ],
    "answer": 3,
    "explanation": "OSPF adalah protokol link-state. Router mengiklankan LSA (link-state), bukan tabel routing. Dari LSA semua router membangun LSDB dan menghitung rute sendiri dengan SPF."
  },
  {
    "category": "OSPF ROUTING",
    "q": "Interface keluar R3 ke R2 berbiaya 64, interface keluar R2 ke R1 berbiaya 1, dan interface R1 yang terhubung ke jaringan 1.1.1.0/24 berbiaya 10. Berapa cost OSPF rute R3 ke 1.1.1.0/24?",
    "options": [
      "64",
      "65",
      "75",
      "11"
    ],
    "answer": 2,
    "explanation": "Cost sebuah rute OSPF adalah akumulasi cost interface keluar sepanjang jalur dari router lokal ke jaringan tujuan: 64 + 1 + 10 = 75."
  },
  {
    "category": "OSPF ROUTING",
    "q": "Router dengan interface GE (1 Gbit/s) dan FE (100 Mbit/s) ternyata memberi cost 1 untuk keduanya, sehingga OSPF tidak bisa membedakan jalur yang lebih cepat. Penyebabnya dan solusinya adalah ...",
    "options": [
      "Reference bandwidth default 100 Mbit/s, solusinya menaikkan nilainya dengan bandwidth-reference",
      "Cost OSPF hanya dihitung dari jumlah hop, solusinya ospf cost 0",
      "OSPF mengabaikan bandwidth, solusinya mengganti Router ID",
      "Interface GE tidak mendukung OSPF, solusinya mengganti network type"
    ],
    "answer": 0,
    "explanation": "Cost = reference bandwidth (default 100 Mbit/s) dibagi bandwidth interface. Untuk 100 Mbit/s dan 1 Gbit/s hasilnya dibulatkan ke minimum 1. Reference bandwidth bisa dinaikkan dengan perintah bandwidth-reference."
  },
  {
    "category": "OSPF ROUTING",
    "q": "Setelah DD (Database Description) berhasil dipertukarkan, R1 membutuhkan detail lengkap sebuah LSA tertentu milik R2. Paket OSPF apa yang dikirim R1 untuk meminta LSA tersebut?",
    "options": [
      "LSR (Link State Request)",
      "Hello",
      "LSAck",
      "LSU (Link State Update)"
    ],
    "answer": 0,
    "explanation": "DD hanya berisi ringkasan LSDB. Router meminta LSA spesifik dengan LSR, lawan bicara menjawab dengan LSU yang membawa LSA lengkap, lalu LSAck sebagai konfirmasi."
  },
  {
    "category": "OSPF ROUTING",
    "q": "Urutan state pembentukan adjacency OSPF yang benar adalah ...",
    "options": [
      "Init - 2-Way - ExStart - Exchange - Loading - Full",
      "2-Way - Init - Exchange - ExStart - Full - Loading",
      "Init - ExStart - 2-Way - Loading - Exchange - Full",
      "ExStart - Init - 2-Way - Full - Exchange - Loading"
    ],
    "answer": 0,
    "explanation": "Hello menghasilkan Init lalu 2-Way. Dilanjutkan negosiasi master/slave (ExStart), tukar ringkasan LSDB (Exchange), minta/terima LSA (Loading), lalu LSDB sinkron (Full)."
  },
  {
    "category": "OSPF ROUTING",
    "q": "Empat router berada pada satu segmen Ethernet (broadcast). Status neighbor antara dua router yang sama-sama DROther adalah ...",
    "options": [
      "Full",
      "2-Way",
      "Init",
      "ExStart"
    ],
    "answer": 1,
    "explanation": "Pada jaringan multi-akses hanya DR dan BDR yang membentuk adjacency (Full) dengan router lain. Antar DROther tetap di 2-Way sehingga jumlah adjacency berkurang."
  },
  {
    "category": "OSPF ROUTING",
    "q": "Pada segmen Ethernet, R1 berprioritas 100, R2 berprioritas 1 (default), dan R3 berprioritas 0. Semuanya aktif bersamaan. Hasil pemilihan yang benar adalah ...",
    "options": [
      "R3 DR, R1 BDR, R2 DROther",
      "R1 DR, R2 BDR, R3 DROther",
      "R2 DR, R1 BDR, R3 DROther",
      "R1 DR, R3 BDR, R2 DROther"
    ],
    "answer": 1,
    "explanation": "Prioritas lebih besar lebih berpeluang jadi DR (rentang 0 sampai 255). R1 (100) menjadi DR, R2 (1) menjadi BDR. Prioritas 0 membuat R3 tidak boleh ikut pemilihan sehingga jadi DROther."
  },
  {
    "category": "OSPF ROUTING",
    "q": "Kenapa DR dan BDR dipilih pada jaringan multi-akses seperti Ethernet?",
    "options": [
      "Agar jumlah adjacency dan volume flooding LSA berkurang",
      "Agar semua router otomatis memakai Router ID yang sama",
      "Agar cost interface selalu bernilai 1",
      "Agar OSPF bisa berjalan tanpa Hello"
    ],
    "answer": 0,
    "explanation": "Jika setiap router membentuk adjacency dengan semua router lain, jumlah adjacency dan flooding LSA membengkak. Dengan DR/BDR hanya DR dan BDR yang membentuk adjacency dengan yang lain."
  },
  {
    "category": "OSPF ROUTING",
    "q": "Interface bertipe PPP (serial) pada OSPF secara default bertipe jaringan ...",
    "options": [
      "Broadcast, pemilihan DR/BDR dilakukan",
      "P2P, tidak ada pemilihan DR/BDR",
      "NBMA, DR/BDR dipilih manual",
      "P2MP, karena itu default semua interface"
    ],
    "answer": 1,
    "explanation": "Tipe jaringan OSPF default ditentukan oleh enkapsulasi data link: PPP default P2P (hanya dua perangkat, tidak perlu DR/BDR), Ethernet default broadcast. P2MP harus dikonfigurasi manual."
  },
  {
    "category": "OSPF ROUTING",
    "q": "Subnet 172.16.8.0/22 akan diaktifkan pada area 0 dengan perintah network. Wildcard mask yang benar adalah ...",
    "options": [
      "0.0.3.255",
      "0.0.0.255",
      "0.0.7.255",
      "255.255.252.0"
    ],
    "answer": 0,
    "explanation": "Wildcard adalah kebalikan mask. Mask /22 = 255.255.252.0, kebalikannya 0.0.3.255. Perintahnya: network 172.16.8.0 0.0.3.255."
  },
  {
    "category": "OSPF ROUTING",
    "q": "Perintah yang benar untuk membuat proses OSPF 1 dengan Router ID 1.1.1.1 adalah ...",
    "options": [
      "ospf 1 router-id 1.1.1.1",
      "router-id 1.1.1.1 ospf 1",
      "ospf router-id 1.1.1.1 area 0",
      "network 1.1.1.1 0.0.0.0 ospf 1"
    ],
    "answer": 0,
    "explanation": "Sintaks di Huawei: ospf [process-id | router-id router-id]. Contoh: ospf 1 router-id 1.1.1.1. Jika router ID tidak diatur, sistem memilih alamat salah satu interface secara otomatis."
  },
  {
    "category": "OSPF ROUTING",
    "q": "Pada R2, GE0/0/0 berada di Area 0 dan GE0/0/1 di Area 1. Peran R2 adalah ...",
    "options": [
      "Router internal Area 0 saja",
      "ASBR",
      "Router internal Area 1 saja",
      "ABR (Area Border Router)"
    ],
    "answer": 3,
    "explanation": "Router yang memiliki interface di lebih dari satu area (salah satunya Area 0) disebut ABR. ABR menghubungkan area non-backbone ke backbone dan dapat meringkas rute di batas area."
  },
  {
    "category": "OSPF ROUTING",
    "q": "Urutan proses OSPF dari menerima informasi sampai rute dipakai meneruskan paket adalah ...",
    "options": [
      "Hitung SPF - flooding LSA - bangun LSDB - pasang ke tabel routing",
      "Bangun neighbor - flooding LSA - bangun LSDB - hitung SPF - pasang ke tabel routing",
      "Bangun LSDB - bangun neighbor - pasang ke tabel routing - hitung SPF",
      "Pasang ke tabel routing - hitung SPF - bangun neighbor - flooding LSA"
    ],
    "answer": 1,
    "explanation": "Router membentuk hubungan neighbor (Hello), bertukar LSA, menyimpannya di LSDB, menjalankan SPF untuk membuat shortest-path tree, lalu memasang jalur terbaik ke tabel routing."
  },
  {
    "category": "OSPF ROUTING",
    "q": "Untuk memastikan neighbor OSPF sudah mencapai state Full, perintah verifikasi yang paling tepat adalah ...",
    "options": [
      "display ospf peer",
      "display ospf routing",
      "display ospf lsdb",
      "display ip routing-table"
    ],
    "answer": 0,
    "explanation": "display ospf peer menampilkan tabel neighbor beserta state-nya (misal Full), Router ID neighbor, dan DR/BDR."
  },
  {
    "category": "OSPF ROUTING",
    "q": "R1 (Router ID 1.1.1.1) dan R2 (Router ID 2.2.2.2) sedang negosiasi pada state ExStart. Siapa yang menjadi master dan alasannya?",
    "options": [
      "R1, karena Router ID lebih kecil",
      "R1, karena yang pertama mengirim Hello",
      "R2, karena interface-nya lebih cepat",
      "R2, karena memiliki Router ID lebih besar"
    ],
    "answer": 3,
    "explanation": "Pada negosiasi master/slave, router dengan Router ID lebih besar menjadi master (mengendalikan nomor urut DD). R2 (2.2.2.2) lebih besar dari R1 (1.1.1.1) jadi R2 master."
  },
  {
    "category": "IPv6 ADDRESSING",
    "q": "Alamat 2001:0DB8:0000:0000:0000:2A2A:0000:0001 disingkat sesuai aturan penulisan IPv6. Hasil singkatan yang benar adalah ...",
    "options": [
      "2001:DB8::2A2A:0:1",
      "2001:DB8::2A2A::1",
      "2001:DB8:0:0:0:2A2A:1",
      "2001:DB8::2A2A:1"
    ],
    "answer": 0,
    "explanation": "Nol di depan tiap grup boleh dibuang, dan satu deret grup 0 berturut-turut boleh diganti \"::\" (hanya sekali). Tiga grup 0 di tengah diganti \"::\", sedangkan grup 0000 tunggal di antara 2A2A dan 0001 tetap ditulis sebagai 0. Hasil: 2001:DB8::2A2A:0:1."
  },
  {
    "category": "IPv6 ADDRESSING",
    "q": "Berapa panjang sebuah alamat IPv6 dan bagaimana penulisannya?",
    "options": [
      "32 bit, empat desimal dipisahkan titik",
      "128 bit, delapan grup 16 bit heksadesimal dipisahkan titik dua",
      "64 bit, empat grup heksadesimal",
      "128 bit, enam belas grup desimal dipisahkan titik"
    ],
    "answer": 1,
    "explanation": "IPv6 berukuran 128 bit, ditulis sebagai delapan grup 16 bit dalam heksadesimal dan dipisahkan titik dua. Huruf tidak membedakan huruf besar kecil."
  },
  {
    "category": "IPv6 ADDRESSING",
    "q": "Host dengan MAC 00-0C-29-3A-5B-7C membentuk interface ID memakai EUI-64. Interface ID yang benar adalah ...",
    "options": [
      "000C:29FF:FE3A:5B7C",
      "020C:29FF:FE3A:5B7C",
      "020C:293A:5B7C:FFFE",
      "FFFE:020C:293A:5B7C"
    ],
    "answer": 1,
    "explanation": "EUI-64: sisipkan FFFE di tengah MAC (00-0C-29-FF-FE-3A-5B-7C), lalu balik bit ke-7 byte pertama (00 menjadi 02). Hasil 020C:29FF:FE3A:5B7C."
  },
  {
    "category": "IPv6 ADDRESSING",
    "q": "Setiap interface IPv6 pada perangkat Huawei harus memiliki alamat yang digunakan untuk SLAAC dan neighbor discovery di satu link dan paketnya tidak diteruskan keluar link. Alamat tersebut adalah ...",
    "options": [
      "Unique local address FC00::/7",
      "Global unicast address",
      "Loopback ::1/128",
      "Link-local address FE80::/10"
    ],
    "answer": 3,
    "explanation": "Link-local address (FE80::/10) berlaku hanya pada satu link, dipakai pada SLAAC dan NDP, dan tidak diforward keluar link. Setiap interface IPv6 wajib punya LLA (otomatis atau manual)."
  },
  {
    "category": "IPv6 ADDRESSING",
    "q": "Perusahaan ingin alamat IPv6 private untuk intranet yang tidak bisa dirouting di Internet publik tetapi prefix-nya tetap unik secara global (probabilitas konflik sangat kecil). Alamat apa yang tepat?",
    "options": [
      "Link-local FE80::/10",
      "Multicast FF00::/8",
      "Unique local address (ULA) FC00::/7 (praktiknya FD00::/8)",
      "Anycast address"
    ],
    "answer": 2,
    "explanation": "ULA dipakai di intranet, tidak bisa diroute di jaringan publik, dan prefix-nya dibuat secara pseudo-random sehingga unik. Dari FC00::/7 saat ini hanya FD00::/8 yang dipakai."
  },
  {
    "category": "IPv6 ADDRESSING",
    "q": "Alamat IPv6 manakah yang setara dengan fungsi alamat APIPA 169.254.0.0/16 pada IPv4?",
    "options": [
      "2001::/16",
      "FE80::/10",
      "::/128",
      "FF02::/16"
    ],
    "answer": 1,
    "explanation": "APIPA IPv4 (169.254.0.0/16) setara dengan link-local address IPv6 FE80::/10. Keduanya otomatis dipakai untuk komunikasi di link lokal."
  },
  {
    "category": "IPv6 ADDRESSING",
    "q": "Berapa solicited-node multicast address untuk alamat 2001:0DB8::213:72FF:FE84:EFDC?",
    "options": [
      "FF02::1:FF84:EFDC",
      "FF02::1",
      "FF02::2",
      "FF02::1:FF72:FFFE"
    ],
    "answer": 0,
    "explanation": "Solicited-node multicast dibentuk dari prefix tetap 104 bit (FF02::1:FF00:0/104) ditambah 24 bit terakhir alamat unicast/anycast. 24 bit terakhir = 84:EFDC, jadi FF02::1:FF84:EFDC. Dipakai untuk neighbor discovery dan DAD."
  },
  {
    "category": "IPv6 ADDRESSING",
    "q": "Pada MAC multicast untuk paket IPv6 multicast, 16 bit pertama adalah ...",
    "options": [
      "01:00",
      "FF:FF",
      "33:33",
      "00:00"
    ],
    "answer": 2,
    "explanation": "Prefix MAC 33:33 dicadangkan untuk multicast IPv6. 32 bit terakhir langsung dipetakan dari 32 bit terakhir alamat IPv6 multicast."
  },
  {
    "category": "IPv6 ADDRESSING",
    "q": "Router IPv6 menerima paket 1500 byte, tetapi MTU link keluar 1400 byte. Apa yang dilakukan router tersebut?",
    "options": [
      "Router mengirim ICMPv6 Packet Too Big (Type 2) ke pengirim dan membuang paket",
      "Router memecah paket menjadi fragmen sesuai MTU 1400",
      "Router memotong paket menjadi 1400 byte dan meneruskannya",
      "Router mengirim ICMPv6 Router Solicitation ke pengirim"
    ],
    "answer": 0,
    "explanation": "Pada IPv6, router perantara tidak memecah paket. Fragmentasi hanya dilakukan oleh node asal. Router membuang paket dan mengirim ICMPv6 Packet Too Big (Type 2) sehingga pengirim menyesuaikan ukuran (path MTU discovery)."
  },
  {
    "category": "IPv6 ADDRESSING",
    "q": "Manakah pernyataan yang benar tentang perbaikan header IPv6 dibanding IPv4?",
    "options": [
      "Header IPv6 punya checksum Layer 3 yang lebih panjang",
      "Router di sepanjang jalur wajib memproses semua extension header",
      "Header IPv6 berukuran tetap 40 byte dan checksum Layer 3 dihapus",
      "Fragmentasi dilakukan di setiap router perantara"
    ],
    "answer": 2,
    "explanation": "Header dasar IPv6 berukuran tetap (40 byte) sehingga forwarding lebih cepat, checksum Layer 3 dihapus (sudah ada di Layer 2 dan Layer 4), fragmentasi di perantara dihapus, dan ada field Flow Label untuk QoS."
  },
  {
    "category": "IPv6 ADDRESSING",
    "q": "Sebelum memakai sebuah alamat unicast IPv6 (termasuk link-local), node harus memastikan tidak ada duplikasi. Mekanisme ini disebut ...",
    "options": [
      "DAD (Duplicate Address Detection) memakai NS ke solicited-node multicast alamat tersebut",
      "Router Discovery memakai RS ke FF02::2",
      "Prefix discovery memakai RA",
      "PMTUD memakai Packet Too Big"
    ],
    "answer": 0,
    "explanation": "DAD adalah fungsi NDP. Node mengirim NS untuk alamat yang akan dipakai ke solicited-node multicast alamat itu. Selama belum lolos DAD, alamat berstatus tentative dan belum boleh dipakai. Jika ada NA balasan, alamat duplikat."
  },
  {
    "category": "IPv6 ADDRESSING",
    "q": "Perangkat mengirim ICMPv6 Type 135 dan menerima Type 136. Fungsi NDP apa yang sedang terjadi?",
    "options": [
      "Address resolution (mirip ARP di IPv4)",
      "Router discovery",
      "Redirect ke next hop terbaik",
      "Ping IPv6"
    ],
    "answer": 0,
    "explanation": "Type 135 = Neighbor Solicitation (NS), Type 136 = Neighbor Advertisement (NA). Pasangan ini dipakai untuk address resolution (mencari MAC dari sebuah IPv6) dan DAD."
  },
  {
    "category": "IPv6 ADDRESSING",
    "q": "Berapa interval pengiriman RA periodik oleh router IPv6 secara default?",
    "options": [
      "Acak antara 200 dan 600 detik",
      "Tepat 30 detik",
      "Acak antara 1 dan 5 detik",
      "Tepat 3600 detik"
    ],
    "answer": 0,
    "explanation": "Router mengirim RA secara periodik dengan interval acak dalam rentang tertentu. Default maksimum 600 detik dan minimum 200 detik. Host juga bisa memicunya lebih cepat lewat RS."
  },
  {
    "category": "IPv6 ADDRESSING",
    "q": "RA dari gateway berisi M bit = 0 dan O bit = 1. Bagaimana perilaku host?",
    "options": [
      "Alamat dan parameter lain dari DHCPv6",
      "Semuanya manual",
      "Alamat dari DHCPv6, DNS dari SLAAC",
      "Alamat dari SLAAC, parameter lain (misal DNS) dari DHCPv6"
    ],
    "answer": 3,
    "explanation": "M=1: alamat dari DHCPv6 (O diabaikan). M=0 dan O=1: alamat dibentuk dengan SLAAC dari prefix RA, DHCPv6 hanya untuk informasi lain (stateless DHCPv6). M=0 dan O=0: semuanya SLAAC."
  },
  {
    "category": "IPv6 ADDRESSING",
    "q": "Urutan empat pesan DHCPv6 pada proses normal klien memperoleh alamat adalah ...",
    "options": [
      "Solicit - Advertise - Request - Reply",
      "Request - Advertise - Solicit - Reply",
      "Solicit - Request - Advertise - Reply",
      "Advertise - Solicit - Reply - Request"
    ],
    "answer": 0,
    "explanation": "Klien mengirim Solicit (multicast ke FF02::1:2), server membalas Advertise, klien memilih server lalu Request, server menjawab Reply sebagai konfirmasi."
  },
  {
    "category": "IPv6 ADDRESSING",
    "q": "Dibanding DHCPv6 (stateful), SLAAC memiliki karakteristik ...",
    "options": [
      "Server menyimpan status alamat tiap klien dan dapat memberi prefix berbagai panjang",
      "Selalu lebih aman dan dapat memberi alamat 128 bit penuh",
      "Stateless, tidak ada penyimpanan status alamat di server, tetapi hanya mendukung prefix 64 bit",
      "Wajib memakai server DHCP"
    ],
    "answer": 2,
    "explanation": "SLAAC berbasis NDP (RA), tidak ada server yang menyimpan status alamat. Host membentuk alamat sendiri dari prefix 64 bit + interface ID. DHCPv6 stateful menyimpan status dan fleksibel dalam panjang prefix."
  },
  {
    "category": "ACL",
    "q": "Jenis ACL dan rentang nomor yang tepat untuk memfilter paket berdasarkan alamat MAC sumber dan VLAN ID adalah ...",
    "options": [
      "Basic ACL 2000 - 2999",
      "Advanced ACL 3000 - 3999",
      "Layer 2 ACL 4000 - 4999",
      "User-defined ACL 5000 - 5999"
    ],
    "answer": 2,
    "explanation": "Layer 2 ACL memfilter berdasarkan informasi header frame Ethernet seperti MAC sumber/tujuan, VLAN ID, dan tipe protokol Layer 2."
  },
  {
    "category": "ACL",
    "q": "Perusahaan ingin memblokir akses Telnet (TCP 23) dari subnet tamu 192.168.30.0/24 ke router 10.1.1.1 saja, trafik lain tetap diizinkan. Konfigurasi yang benar adalah ...",
    "options": [
      "acl 3000 / rule 5 deny tcp source 192.168.30.0 0.0.0.255 destination 10.1.1.1 0 destination-port eq 23 / rule 10 permit ip",
      "acl 2000 / rule 5 deny source 192.168.30.0 0.0.0.255 / rule 10 permit",
      "acl 3000 / rule 5 permit ip / rule 10 deny tcp source 192.168.30.0 0.0.0.255 destination 10.1.1.1 0 destination-port eq 23",
      "acl 3000 / rule 5 deny udp source 192.168.30.0 0.0.0.255 destination 10.1.1.1 0 destination-port eq 23 / rule 10 permit ip"
    ],
    "answer": 0,
    "explanation": "Butuh filter tujuan, protokol TCP, dan port 23, jadi Advanced ACL. Rule deny spesifik diletakkan lebih dulu (ID kecil), lalu permit ip untuk sisanya."
  },
  {
    "category": "ACL",
    "q": "ACL 2000 punya rule 5 permit source 10.1.1.0 0.0.0.255, lalu rule 10 deny source 10.1.1.5 0. Paket dari 10.1.1.5 diproses bagaimana?",
    "options": [
      "Ditolak oleh rule 10 karena lebih spesifik",
      "Ditolak karena rule deny selalu diprioritaskan",
      "Dicocokkan oleh kedua rule sekaligus",
      "Dicocokkan oleh rule 5 (permit), rule 10 tidak pernah dievaluasi untuk paket itu"
    ],
    "answer": 3,
    "explanation": "Rule dicocokkan berurutan dari ID terkecil dan berhenti pada kecocokan pertama. 10.1.1.5 sudah cocok dengan rule 5, jadi rule 10 tidak pernah dipakai. Agar host itu ditolak, deny harus diberi ID lebih kecil dari permit."
  },
  {
    "category": "ACL",
    "q": "ACL memiliki rule ID 5, 10, dan 11 (step default 5). Jika admin menambah rule baru tanpa menentukan ID, ID apa yang diberikan sistem?",
    "options": [
      "12",
      "15",
      "20",
      "11"
    ],
    "answer": 1,
    "explanation": "Sistem memberi ID yang lebih besar dari ID terbesar saat ini dan merupakan kelipatan terkecil dari step. ID terbesar 11, kelipatan 5 terkecil yang lebih besar dari 11 adalah 15."
  },
  {
    "category": "ACL",
    "q": "Wildcard mask untuk mencocokkan seluruh jaringan 172.16.0.0/20 adalah ...",
    "options": [
      "0.0.0.255",
      "0.0.15.255",
      "0.0.255.255",
      "0.0.240.0"
    ],
    "answer": 1,
    "explanation": "Wildcard adalah kebalikan mask. Mask /20 = 255.255.240.0, kebalikannya 0.0.15.255 (bit 0 harus cocok persis, bit 1 bebas)."
  },
  {
    "category": "ACL",
    "q": "Wildcard 0.0.0.254 pada rule source 192.168.1.1 akan mencocokkan ...",
    "options": [
      "Host dengan oktet terakhir ganjil (192.168.1.1, .3, .5, dst)",
      "Hanya host 192.168.1.1",
      "Semua host 192.168.1.0/24",
      "Semua IP address"
    ],
    "answer": 0,
    "explanation": "Wildcard 254 = 11111110. Tujuh bit pertama oktet terakhir bebas dan bit terakhir (0) harus persis sama dengan bit terakhir 192.168.1.1 yaitu 1, sehingga yang cocok hanya alamat ganjil."
  },
  {
    "category": "ACL",
    "q": "Pada konfigurasi packet filtering berbasis MQC, komponen yang menentukan tindakan permit atau deny pada paket yang cocok adalah ...",
    "options": [
      "Traffic classifier",
      "Traffic policy",
      "Traffic behavior",
      "ACL rule saja"
    ],
    "answer": 2,
    "explanation": "MQC punya tiga entitas: traffic classifier (memanggil ACL dan menentukan paket yang diproses), traffic behavior (menentukan aksi permit atau deny), dan traffic policy (mengaitkan classifier dengan behavior, lalu diterapkan ke interface)."
  },
  {
    "category": "ACL",
    "q": "Urutan konfigurasi packet filtering MQC yang benar adalah ...",
    "options": [
      "Terapkan traffic-policy ke interface, buat classifier, buat behavior, buat policy",
      "Buat behavior, buat interface, buat ACL, buat policy",
      "Buat ACL, buat classifier (if-match acl), buat behavior, buat policy (classifier ... behavior ...), terapkan ke interface",
      "Buat policy dulu, lalu ACL, lalu terapkan di classifier"
    ],
    "answer": 2,
    "explanation": "Langkahnya: buat ACL, buat traffic classifier dan panggil ACL (if-match acl), buat traffic behavior dan tentukan aksinya, buat traffic policy dan ikat classifier dengan behavior, lalu terapkan traffic-policy di interface (inbound/outbound)."
  },
  {
    "category": "ACL",
    "q": "Agar FTP server R2 hanya dapat diakses oleh R1 (192.168.1.1), ACL basic 2001 yang tepat adalah ...",
    "options": [
      "rule 5 permit source 192.168.1.1 0 / rule 10 deny",
      "rule 5 deny source 192.168.1.1 0 / rule 10 permit",
      "rule 5 permit source 192.168.1.0 0.0.0.255 / rule 10 deny",
      "rule 5 deny / rule 10 permit source 192.168.1.1 0"
    ],
    "answer": 0,
    "explanation": "Rule permit spesifik untuk host 192.168.1.1 (wildcard 0 = cocok persis) diletakkan lebih dulu, lalu deny untuk semua yang lain. ACL ini lalu dipanggil oleh modul FTP server."
  },
  {
    "category": "ACL",
    "q": "Parameter yang bisa dipakai Advanced ACL tetapi TIDAK bisa dipakai Basic ACL adalah ...",
    "options": [
      "Source IP address",
      "Time range",
      "Fragment information",
      "Destination port TCP/UDP"
    ],
    "answer": 3,
    "explanation": "Basic ACL hanya mencakup IP sumber, fragment, dan time range. Advanced ACL menambah IP tujuan, jenis protokol IP, port sumber/tujuan TCP/UDP."
  },
  {
    "category": "ACL",
    "q": "Rule \"rule 20 permit ip source 0.0.0.0 255.255.255.255\" (atau any) memiliki arti ...",
    "options": [
      "Mencocokkan hanya alamat 0.0.0.0",
      "Menolak semua paket",
      "Mencocokkan seluruh alamat IP sumber",
      "Mencocokkan seluruh jaringan 255.255.255.255/32"
    ],
    "answer": 2,
    "explanation": "Wildcard 255.255.255.255 berarti semua bit bebas, sehingga alamat berapa pun cocok (sama dengan kata kunci any). Rule permit ini lazim dipakai di akhir untuk mengizinkan sisa trafik."
  },
  {
    "category": "AAA",
    "q": "Seorang pengguna sudah berhasil login ke switch tetapi tidak diperbolehkan menjalankan perintah konfigurasi tertentu. Fungsi AAA yang berperan membatasi hal ini adalah ...",
    "options": [
      "Accounting",
      "Authorization",
      "Authentication",
      "Auditing"
    ],
    "answer": 1,
    "explanation": "Authorization memberi hak akses berbeda kepada pengguna dan membatasi layanan atau perintah yang tersedia. Authentication hanya memastikan identitas."
  },
  {
    "category": "AAA",
    "q": "Fungsi Accounting pada AAA digunakan untuk ...",
    "options": [
      "Memastikan identitas pengguna benar",
      "Menentukan hak akses pengguna",
      "Mencatat aktivitas dan penggunaan sumber daya jaringan pengguna (jenis layanan, waktu mulai, volume data) untuk penagihan berbasis waktu atau trafik",
      "Mengenkripsi seluruh trafik pengguna"
    ],
    "answer": 2,
    "explanation": "Accounting merekam operasi pengguna selama memakai layanan jaringan, termasuk jenis layanan, waktu mulai, dan volume data, sehingga dapat dipakai untuk penagihan berdasar waktu atau trafik."
  },
  {
    "category": "AAA",
    "q": "Pernyataan yang benar tentang port dan transport RADIUS dan HWTACACS adalah ...",
    "options": [
      "RADIUS memakai UDP 1812 (otentikasi) dan 1813 (accounting), HWTACACS memakai TCP 49",
      "RADIUS memakai TCP 49, HWTACACS memakai UDP 1812 dan 1813",
      "Keduanya memakai UDP 49",
      "Keduanya memakai TCP 1812"
    ],
    "answer": 0,
    "explanation": "RADIUS memakai UDP port 1812 untuk otentikasi dan 1813 untuk accounting. HWTACACS memakai TCP port 49."
  },
  {
    "category": "AAA",
    "q": "Administrator butuh server AAA yang memungkinkan authentication, authorization, dan accounting dijalankan di server yang berbeda dan terpisah. Protokol yang tepat adalah ...",
    "options": [
      "RADIUS, karena menggabungkan authentication dan authorization",
      "HWTACACS, karena memisahkan authentication, authorization, dan accounting",
      "LDAP, karena menyimpan data yang jarang berubah",
      "Active Directory, karena mendukung accounting terpisah"
    ],
    "answer": 1,
    "explanation": "HWTACACS menyediakan authentication, authorization, dan accounting secara independen yang dapat ditempatkan pada server berbeda. RADIUS menggabungkan authentication dan authorization."
  },
  {
    "category": "AAA",
    "q": "Untuk keamanan pesan antara RADIUS client dan server, digunakan ...",
    "options": [
      "Public key yang dikirim di setiap paket",
      "Nomor port acak tiap sesi",
      "Tidak ada, RADIUS tidak punya mekanisme pengamanan",
      "Shared key yang dikonfigurasi di kedua sisi dan tidak dikirim lewat jaringan"
    ],
    "answer": 3,
    "explanation": "Pesan antara RADIUS server dan client diautentikasi dengan shared key. Kunci ditukar secara out-of-band dan diketahui kedua pihak, tidak ditransmisikan lewat jaringan."
  },
  {
    "category": "AAA",
    "q": "RADIUS server umumnya memelihara tiga basis data. Basis data yang menyimpan informasi perangkat RADIUS client (misalnya switch atau WAC yang boleh bertanya ke server) adalah ...",
    "options": [
      "Users",
      "Clients",
      "Dictionary",
      "Domain"
    ],
    "answer": 1,
    "explanation": "Database Users menyimpan data pengguna (username, password, dll), Clients menyimpan informasi RADIUS client, Dictionary menyimpan atribut RADIUS beserta nilai-nilainya."
  },
  {
    "category": "AAA",
    "q": "Skema otentikasi diatur dengan urutan metode: RADIUS lalu local. Server RADIUS tidak merespons (down). Apa yang terjadi?",
    "options": [
      "Pengguna langsung ditolak",
      "Perangkat mengabaikan otentikasi",
      "Perangkat menghapus akun local",
      "Perangkat memakai metode berikutnya (local) sebagai cadangan"
    ],
    "answer": 3,
    "explanation": "Perangkat memakai metode pertama dahulu. Jika tidak merespons, ia berpindah ke metode berikutnya pada skema. Otentikasi hanya gagal bila daftar metode habis tanpa respons."
  },
  {
    "category": "AAA",
    "q": "Pada skema otorisasi dengan dua metode, metode pertama (RADIUS) merespons dengan pesan \"authorization failure\". Apa yang terjadi?",
    "options": [
      "Perangkat mencoba metode kedua",
      "Perangkat mengizinkan semua perintah",
      "Otorisasi selesai dan server menolak layanan untuk pengguna, metode berikutnya tidak dicoba",
      "Perangkat meminta pengguna mengulang login tanpa batas"
    ],
    "answer": 2,
    "explanation": "Jika metode sebelumnya merespons dengan kegagalan otorisasi, server menolak layanan dan otorisasi berakhir tanpa mencoba metode berikutnya. Metode berikutnya hanya dipakai bila metode sebelumnya tidak merespons."
  },
  {
    "category": "AAA",
    "q": "Pada skema accounting di perangkat Huawei, aturan yang benar adalah ...",
    "options": [
      "Dapat menetapkan beberapa metode accounting sekaligus sebagai cadangan",
      "Hanya satu metode accounting yang dapat ditetapkan dalam satu skema",
      "Accounting tidak mendukung RADIUS",
      "Accounting hanya didukung LDAP"
    ],
    "answer": 1,
    "explanation": "Dalam satu skema accounting hanya boleh satu metode (misalnya RADIUS accounting, HWTACACS accounting, atau non-accounting)."
  },
  {
    "category": "AAA",
    "q": "Pengguna login dengan username \"andi@kampus.id\", tetapi domain \"kampus.id\" tidak dikonfigurasi di perangkat. Pengguna akan ...",
    "options": [
      "Ditolak tanpa diproses",
      "Dibuatkan domain baru otomatis",
      "Dianggap administrator",
      "Dimasukkan ke global default domain sesuai tipe pengguna"
    ],
    "answer": 3,
    "explanation": "Domain pengguna ditentukan dari username saat login. Jika username tidak memuat domain atau domain-nya tidak dikonfigurasi, perangkat memasukkan pengguna ke global default domain berdasar tipe penggunanya."
  },
  {
    "category": "AAA",
    "q": "Metode otentikasi yang paling tepat untuk mengautentikasi administrator yang login ke perangkat, dengan informasi pengguna disimpan di perangkat itu sendiri, adalah ...",
    "options": [
      "Third-party authentication di RADIUS server",
      "Non-authentication",
      "Active Directory accounting",
      "Local authentication"
    ],
    "answer": 3,
    "explanation": "Pada local authentication perangkat bertindak sebagai server dan menyimpan informasi pengguna sendiri. Pemrosesan cepat dan murah, tetapi kapasitas penyimpanan terbatas, sehingga lazim untuk administrator. Third-party authentication lazim untuk pengguna akses."
  },
  {
    "category": "AAA",
    "q": "Peran \"AAA client\" pada arsitektur AAA adalah ...",
    "options": [
      "Server yang menyimpan semua data pengguna",
      "Pengguna akhir yang memasukkan password",
      "Perangkat jaringan (misal switch atau router) yang mengotentikasi pengguna dan mengelola akses pengguna",
      "Database domain"
    ],
    "answer": 2,
    "explanation": "AAA client biasanya adalah perangkat jaringan yang mengotentikasi pengguna dan mengatur akses mereka. AAA server (atau server otentikasi, otorisasi, accounting) mengelola informasi pengguna secara terpusat."
  },
  {
    "category": "NETWORK SERVICES",
    "q": "Sebuah aplikasi panggilan video lebih mementingkan latensi rendah dan dapat mentoleransi sedikit kehilangan paket. Protokol transport yang paling sesuai adalah ...",
    "options": [
      "TCP, karena menjamin urutan dan keandalan",
      "TCP, karena memakai three-way handshake",
      "UDP, karena ringan (tanpa koneksi) dan berlatensi rendah",
      "UDP, karena menjamin retransmisi otomatis"
    ],
    "answer": 2,
    "explanation": "UDP connectionless, best-effort, overhead dan latensi rendah. Cocok untuk video/suara, game online, query DNS. TCP cocok bila keandalan lebih penting daripada kecepatan (web, FTP, email, Telnet/SSH)."
  },
  {
    "category": "NETWORK SERVICES",
    "q": "Tiga segmen pembuka koneksi TCP (three-way handshake) secara berurutan adalah ...",
    "options": [
      "ACK, SYN, SYN+ACK",
      "SYN, ACK, SYN+ACK",
      "SYN, SYN+ACK, ACK",
      "FIN, ACK, FIN+ACK"
    ],
    "answer": 2,
    "explanation": "Klien kirim SYN, server balas SYN+ACK, klien kirim ACK. Setelah itu koneksi terbentuk dan data bisa dikirim."
  },
  {
    "category": "NETWORK SERVICES",
    "q": "Penutupan koneksi TCP secara normal memerlukan pertukaran berapa segmen?",
    "options": [
      "2",
      "3",
      "5",
      "4"
    ],
    "answer": 3,
    "explanation": "Penutupan memakai four-way handshake: FIN dari satu pihak, ACK, FIN dari pihak lain, lalu ACK terakhir."
  },
  {
    "category": "NETWORK SERVICES",
    "q": "PC1 (1.1.1.1) membuka halaman web di server 2.2.2.2. Pada segmen TCP pertama, port yang digunakan biasanya ...",
    "options": [
      "Port sumber dinamis (misal 1024), port tujuan 80",
      "Port sumber 80, port tujuan dinamis (misal 1024)",
      "Port sumber 23, port tujuan 80",
      "Port sumber dan tujuan sama-sama 80"
    ],
    "answer": 0,
    "explanation": "Port sumber klien dipilih dinamis dari port yang belum terpakai. Port tujuan ditentukan aplikasi di server (HTTP = 80)."
  },
  {
    "category": "NETWORK SERVICES",
    "q": "Teknisi akan mengunggah file sistem perangkat (.cc) dan mencadangkan file konfigurasi teks (.cfg) lewat FTP. Mode transfer yang tepat adalah ...",
    "options": [
      "ASCII untuk .cc dan binary untuk .cfg",
      "Binary untuk keduanya",
      "Binary untuk .cc dan ASCII untuk .cfg",
      "ASCII untuk keduanya"
    ],
    "answer": 2,
    "explanation": "ASCII dipakai untuk file teks (txt, log, cfg), sedangkan binary untuk file non-teks seperti software (.cc, .bin), gambar, atau program. Pada materi, ASCII direkomendasikan untuk file konfigurasi dan log, binary untuk file software perangkat."
  },
  {
    "category": "NETWORK SERVICES",
    "q": "Port yang digunakan FTP untuk koneksi kontrol dan (pada mode aktif) koneksi data adalah ...",
    "options": [
      "Kontrol TCP 21, data TCP 20",
      "Kontrol TCP 20, data TCP 21",
      "Kontrol UDP 69, data UDP 20",
      "Kontrol TCP 22, data TCP 21"
    ],
    "answer": 0,
    "explanation": "Koneksi kontrol (perintah) memakai TCP port 21. Koneksi data umumnya TCP port 20 (pada mode aktif server memulai dari port 20)."
  },
  {
    "category": "NETWORK SERVICES",
    "q": "Klien FTP berada di belakang firewall yang memblokir koneksi masuk dari server. Mode FTP yang paling tepat adalah ...",
    "options": [
      "Active mode (server membuka koneksi data dari port 20 ke klien)",
      "Broadcast mode",
      "Mode ASCII",
      "Passive mode (klien yang memulai koneksi data ke port server)"
    ],
    "answer": 3,
    "explanation": "Pada passive mode klien mengirim PASV, server memberi tahu port N, dan klien yang menginisiasi koneksi data ke server. Cocok untuk klien di belakang firewall. Pada active mode server yang memulai ke klien sehingga sering diblokir."
  },
  {
    "category": "NETWORK SERVICES",
    "q": "Setelah \"ftp server enable\" dan akun admin1 dibuat, koneksi FTP selalu gagal otentikasi. Konfigurasi akun lokal yang wajib ada adalah ...",
    "options": [
      "Service type telnet dan privilege level 0",
      "Service type ssh dan privilege level 1",
      "Service type ftp, privilege level 3, dan direktori FTP yang diizinkan",
      "Hanya password tanpa service type"
    ],
    "answer": 2,
    "explanation": "Akun FTP harus punya service-type ftp, privilege level 3 (level manajemen, jika tidak koneksi FTP tidak bisa dibuat), dan authorized directory lewat ftp-directory."
  },
  {
    "category": "NETWORK SERVICES",
    "q": "Telnet server di R2 sudah aktif, tetapi pengguna setelah login hanya dapat menjalankan perintah level sangat rendah. Penyebab paling mungkin adalah ...",
    "options": [
      "Port Telnet bukan 23",
      "Telnet tidak mendukung level",
      "R1 tidak punya IP address",
      "Privilege level user interface VTY default 0 dan level user lokal belum diatur"
    ],
    "answer": 3,
    "explanation": "Level default user interface VTY adalah 0. Setelah login pengguna hanya bisa menjalankan perintah dengan level di bawah atau sama dengan level yang diberikan, jadi level user lokal (local-user ... privilege level) atau VTY perlu diatur."
  },
  {
    "category": "NETWORK SERVICES",
    "q": "Teknisi mengaktifkan \"protocol inbound ssh\" di VTY tetapi SSH tetap tidak berfungsi. Penyebab paling mungkin?",
    "options": [
      "SSH memakai UDP 22",
      "VTY belum dikonfigurasi dengan authentication-mode aaa",
      "Port 23 belum dibuka",
      "SSH hanya mendukung user tanpa password"
    ],
    "answer": 1,
    "explanation": "Agar VTY mendukung SSH, otentikasi AAA harus dikonfigurasi pada user interface VTY. Tanpa itu, perintah protocol inbound ssh tidak berlaku."
  },
  {
    "category": "NETWORK SERVICES",
    "q": "Urutan tahap pembentukan sesi SSH yang benar adalah ...",
    "options": [
      "Key exchange - version negotiation - session request - user authentication",
      "User authentication - key exchange - version negotiation - session interaction",
      "Session request - version negotiation - algorithm negotiation - key exchange",
      "Version negotiation - algorithm negotiation - key exchange - user authentication - session request - session interaction"
    ],
    "answer": 3,
    "explanation": "SSH dimulai dari TCP 22, lalu negosiasi versi, negosiasi algoritma, pertukaran kunci (membuat session key dan session ID, server diotentikasi), otentikasi pengguna, permintaan sesi (SFTP atau STelnet), dan interaksi sesi terenkripsi."
  },
  {
    "category": "NETWORK SERVICES",
    "q": "Ancaman utama FTP dan Telnet yang membuat SSH direkomendasikan adalah ...",
    "options": [
      "Keduanya memakai UDP sehingga tidak andal",
      "Keduanya tidak mendukung port",
      "Keduanya mengirim data (termasuk username dan password) dalam plaintext sehingga mudah disadap",
      "Keduanya tidak bisa dipakai pada perangkat jaringan"
    ],
    "answer": 2,
    "explanation": "FTP dan Telnet tidak punya mekanisme otentikasi aman dan mengirim data plaintext lewat TCP. SSH menyediakan kanal terenkripsi dan otentikasi kuat, sehingga SFTP menggantikan FTP dan STelnet menggantikan Telnet."
  },
  {
    "category": "NETWORK SERVICES",
    "q": "Admin mengubah port SSH server ke nomor lain. Apa yang terjadi pada koneksi SSH yang sedang aktif?",
    "options": [
      "Tetap berjalan seperti biasa",
      "Server menutup port 22 tanpa memutus sesi",
      "Server berpindah ke UDP",
      "Server menghentikan semua koneksi SSH yang ada lalu mendengarkan di port baru"
    ],
    "answer": 3,
    "explanation": "Jika port baru dikonfigurasi, SSH server menghentikan semua koneksi SSH yang ada lalu mendengarkan di port baru. Ini lebih aman karena mencegah penyerang langsung menyambung ke port standar."
  },
  {
    "category": "NETWORK SERVICES",
    "q": "Perbedaan peran SFTP dan STelnet yang tepat adalah ...",
    "options": [
      "SFTP untuk transfer file dan manajemen file, STelnet untuk akses CLI jarak jauh yang aman; keduanya berjalan di atas SSH",
      "SFTP untuk akses CLI jarak jauh, STelnet untuk transfer file",
      "Keduanya hanya untuk transfer file",
      "Keduanya berjalan di atas UDP 69"
    ],
    "answer": 0,
    "explanation": "Kedua layanan berjalan di atas koneksi SSH (TCP 22). SFTP versi aman dari FTP untuk transfer dan pengelolaan file. STelnet versi aman dari Telnet untuk login CLI."
  },
  {
    "category": "NETWORK SERVICES",
    "q": "Protokol aplikasi mana yang paling umum berjalan di atas UDP?",
    "options": [
      "HTTP",
      "FTP",
      "Telnet",
      "DNS (query)"
    ],
    "answer": 3,
    "explanation": "Query DNS, video/suara, dan game online umum memakai UDP karena membutuhkan latensi rendah. HTTP/HTTPS, FTP, SMTP, dan Telnet/SSH memakai TCP."
  },
  {
    "category": "NAT",
    "q": "Kenapa alamat private (misal 192.168.0.0/16) dapat dipakai ulang di banyak LAN berbeda, tetapi tidak bisa langsung berkomunikasi lewat Internet?",
    "options": [
      "Karena alamat private dialokasikan unik secara global oleh IANA",
      "Karena alamat private hanya berfungsi pada IPv6",
      "Karena alamat private bebas dipakai di internal tetapi tidak diroute di Internet, sehingga harus diterjemahkan ke alamat public dengan NAT",
      "Karena alamat private hanya dipakai oleh ISP"
    ],
    "answer": 2,
    "explanation": "Blok private (10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16) bebas dipakai organisasi mana pun dan dapat dipakai ulang. Karena tidak unik global, tidak dirouting di Internet, sehingga perlu NAT agar bisa mengakses Internet."
  },
  {
    "category": "NAT",
    "q": "PC di intranet mengakses server Internet. Pada paket yang keluar dari router NAT, bagian yang diterjemahkan oleh Source NAT adalah ...",
    "options": [
      "Alamat tujuan diganti dengan alamat private",
      "Alamat sumber private diganti dengan alamat public",
      "Alamat MAC sumber diganti",
      "Nomor VLAN diganti"
    ],
    "answer": 1,
    "explanation": "Source NAT menerjemahkan alamat IP sumber (private menjadi public) pada trafik keluar. Pada trafik balasan, alamat tujuan diterjemahkan kembali ke alamat private."
  },
  {
    "category": "NAT",
    "q": "Perusahaan punya 6 alamat public (1.1.1.10 sampai 1.1.1.15) dan hanya sedikit host intranet yang mengakses Internet. Jika memakai NAT No-PAT, berapa host intranet maksimum yang bisa mengakses Internet bersamaan?",
    "options": [
      "254",
      "65535",
      "1",
      "6"
    ],
    "answer": 3,
    "explanation": "NAT No-PAT menerjemahkan alamat saja, satu alamat private ke satu alamat public khusus, port tidak berubah. Jadi jumlah host yang bisa mengakses bersamaan sama dengan jumlah alamat public di pool (6)."
  },
  {
    "category": "NAT",
    "q": "Ratusan host intranet harus berbagi 6 alamat public. Jenis NAT yang paling sesuai dan rentang port hasil terjemahannya adalah ...",
    "options": [
      "No-PAT, port tidak berubah",
      "NAT Server, port 1 sampai 1023",
      "Destination NAT, port 80 saja",
      "NAPT, port 2048 sampai 65535"
    ],
    "answer": 3,
    "explanation": "NAPT menerjemahkan alamat sekaligus port. Port hasil terjemahan diambil dari rentang 2048 sampai 65535 sehingga banyak host dapat berbagi satu atau beberapa alamat public."
  },
  {
    "category": "NAT",
    "q": "Router egress mendapat alamat public dari ISP lewat DHCP/PPPoE sehingga alamat interface WAN bisa berubah. Jenis NAT yang paling cocok adalah ...",
    "options": [
      "NAT Server",
      "Easy IP",
      "NAT No-PAT dengan address-group tetap",
      "no-nat"
    ],
    "answer": 1,
    "explanation": "Easy IP memakai alamat interface keluar (WAN) sebagai alamat sumber hasil terjemahan, sekaligus menerjemahkan port, dan tidak butuh address pool. Cocok bila alamat public diperoleh dinamis."
  },
  {
    "category": "NAT",
    "q": "Aksi pada NAT policy rule yang menghasilkan NAPT adalah ...",
    "options": [
      "action no-nat",
      "action source-nat easy-ip",
      "action permit",
      "action source-nat address-group nama-grup (address-group mode pat)"
    ],
    "answer": 3,
    "explanation": "Jika address-group ditentukan pada action source-nat, yang berlaku adalah NAPT (pada pool mode pat). Jika easy-ip yang dipilih berlaku Easy IP. no-nat berarti trafik tidak di-NAT."
  },
  {
    "category": "NAT",
    "q": "Server web 192.168.10.20 port 80 di DMZ harus bisa diakses dari Internet lewat alamat 203.0.113.10 port 8080 secara tetap. Jenis NAT yang tepat adalah ...",
    "options": [
      "Source NAT NAPT",
      "Easy IP",
      "NAT No-PAT",
      "NAT Server (destination NAT statis)"
    ],
    "answer": 3,
    "explanation": "NAT Server adalah destination NAT statis yang memetakan alamat dan port public ke alamat dan port private tetap, sehingga pengguna luar bisa mengakses server internal. Contoh perintah: nat server protocol tcp global 203.0.113.10 8080 inside 192.168.10.20 80."
  },
  {
    "category": "NAT",
    "q": "Pada router Huawei, tabel yang digunakan NAPT dan Easy IP untuk menyimpan informasi aliran translasi dinamis berdasarkan 5-tuple adalah ...",
    "options": [
      "Server mapping table",
      "ARP table",
      "Session table",
      "OSPF LSDB"
    ],
    "answer": 2,
    "explanation": "NAPT dan Easy IP memakai session table. Setiap entri mewakili satu aliran (IP dan port sumber/tujuan, protokol) beserta statusnya, dibuat saat paket di-NAT dan dihapus ketika sesi berakhir. NAT No-PAT dan NAT Server menghasilkan entri pada server mapping table."
  },
  {
    "category": "NAT",
    "q": "Pada pemrosesan NAT di perangkat Huawei, ketika paket diterima di interface masuk yang NAT-enabled, pencarian apa yang dilakukan lebih dulu?",
    "options": [
      "Pencarian source NAT",
      "Pencarian ACL accounting",
      "Pencarian rute default",
      "Pencarian destination NAT yang cocok"
    ],
    "answer": 3,
    "explanation": "Alurnya: paket diterima, perangkat mencari destination NAT yang cocok (jika ada, alamat tujuan diterjemahkan). Pada interface keluar yang NAT-enabled perangkat mencari kebijakan source NAT."
  },
  {
    "category": "NAT",
    "q": "Pool NAT dan NAT policy sudah dikonfigurasi, tetapi PC intranet tetap tidak bisa mengakses Internet dan tidak ada session NAT. Perintah pada interface WAN yang kemungkinan terlewat adalah ...",
    "options": [
      "nat enable",
      "undo portswitch",
      "mode pat",
      "section 1.1.1.10 1.1.1.15"
    ],
    "answer": 0,
    "explanation": "Fungsi NAT harus diaktifkan pada interface keluar dengan perintah nat enable (contoh pada 10GE0/0/2 yang berIP 1.1.1.1/24)."
  },
  {
    "category": "NAT",
    "q": "Alamat hasil NAT (pool 1.1.1.10 sampai 1.1.1.15) tidak dipasang pada interface mana pun, dan R2 (router ISP) tidak mengetahui rute ke alamat itu sehingga balasan dari Internet tidak kembali. Solusi yang tepat adalah ...",
    "options": [
      "Mengganti seluruh alamat pool dengan alamat private",
      "Mematikan NAT",
      "Mengkonfigurasi static route di R2 untuk alamat pool dengan next hop 1.1.1.1 (R1)",
      "Menaikkan lease DHCP"
    ],
    "answer": 2,
    "explanation": "Alamat hasil translasi tidak dipasang di interface sehingga tidak ada protokol routing yang menyebarkannya. Perlu static route di R2 (atau minta ISP) menuju alamat pool dengan next hop R1."
  },
  {
    "category": "NAT",
    "q": "Trafik antara dua segmen internal yang melewati router NAT tidak boleh diterjemahkan. Aksi pada NAT policy rule yang tepat adalah ...",
    "options": [
      "source-nat easy-ip",
      "no-nat",
      "source-nat address-group",
      "nat server"
    ],
    "answer": 1,
    "explanation": "Action no-nat berarti trafik yang cocok dengan rule tidak di-NAT. Rule ini ditempatkan di atas rule source-nat agar dievaluasi lebih dulu."
  },
  {
    "category": "NAT",
    "q": "Rule 1 melakukan source-nat untuk 192.168.1.0/24, lalu rule 2 melakukan no-nat untuk host 192.168.1.10. Apa yang terjadi pada trafik dari 192.168.1.10?",
    "options": [
      "Tidak di-NAT karena rule 2 lebih spesifik",
      "Dibuang oleh router",
      "Di-NAT dua kali",
      "Di-NAT oleh rule 1 karena rule dicocokkan dari atas ke bawah dan rule 1 lebih dulu cocok"
    ],
    "answer": 3,
    "explanation": "Jika ada beberapa rule NAT policy, perangkat mencocokkan dari atas ke bawah sesuai urutan di daftar. Rule 1 cocok untuk seluruh /24 termasuk 192.168.1.10, sehingga rule 2 tidak pernah dipakai. Rule no-nat seharusnya diletakkan di atas."
  },
  {
    "category": "NAT",
    "q": "Perintah verifikasi untuk melihat bahwa PC 192.168.1.1 diterjemahkan menjadi 1.1.1.10, termasuk New SrcAddr, pada router NAT adalah ...",
    "options": [
      "display ip routing-table",
      "display ospf peer",
      "display arp",
      "display session all verbose"
    ],
    "answer": 3,
    "explanation": "display session all verbose menampilkan session NAT beserta alamat sebelum dan sesudah NAT (SrcAddr 192.168.1.1, New SrcAddr 1.1.1.10)."
  },
  {
    "category": "NAT",
    "q": "Rumah memakai topologi PC -> Home Router (WAN 192.168.0.2) -> ONU (WAN 100.100.0.15) -> Internet. Berapa kali translasi terjadi dan apa hasil translasi terakhir?",
    "options": [
      "Satu kali, ke 192.168.0.2",
      "Dua kali, translasi terakhir ke 100.100.0.15",
      "Tiga kali, ke 192.168.0.1",
      "Tidak ada translasi karena semua perangkat berada di satu LAN"
    ],
    "answer": 1,
    "explanation": "Translasi pertama di home router: IP PC menjadi 192.168.0.2 (interface WAN home router). Translasi kedua di ONU: 192.168.0.2 menjadi 100.100.0.15 (alamat yang diperoleh ONU dari penyedia layanan)."
  },
  {
    "category": "WLAN BASICS",
    "q": "Pernyataan yang tepat tentang hubungan WLAN dan Wi-Fi adalah ...",
    "options": [
      "Semua WLAN pasti Wi-Fi, tetapi tidak semua Wi-Fi adalah WLAN",
      "Wi-Fi adalah merek dagang milik Wi-Fi Alliance dan semua Wi-Fi adalah WLAN, tetapi tidak semua WLAN adalah Wi-Fi",
      "WLAN selalu memakai kabel tembaga",
      "Wi-Fi hanya beroperasi di pita 900 MHz"
    ],
    "answer": 1,
    "explanation": "WLAN adalah jaringan lokal yang memakai teknologi nirkabel. Wi-Fi adalah teknologi WLAN paling umum dan merupakan merek dagang Wi-Fi Alliance. Jadi semua Wi-Fi adalah WLAN, tetapi tidak semua WLAN adalah Wi-Fi (misal Bluetooth)."
  },
  {
    "category": "WLAN BASICS",
    "q": "Dua sinyal radio berfrekuensi sama tiba di penerima dengan beda fase 180 derajat. Apa dampaknya?",
    "options": [
      "Sinyal saling menguatkan",
      "Frekuensi menjadi dua kali lipat",
      "Tidak ada dampak",
      "Sinyal saling melemahkan (dapat saling meniadakan)"
    ],
    "answer": 3,
    "explanation": "Jika sinyal bersefase sama, keduanya bertumpuk sehingga menguat. Jika berbeda fase 180 derajat, keduanya saling melemahkan atau meniadakan."
  },
  {
    "category": "WLAN BASICS",
    "q": "Pada komunikasi nirkabel, parameter gelombang yang mencerminkan kekuatan sinyal adalah ...",
    "options": [
      "Fase",
      "Amplitudo",
      "Panjang gelombang",
      "Frekuensi"
    ],
    "answer": 1,
    "explanation": "Amplitudo adalah jarak dari garis keseimbangan ke puncak. Perubahan amplitudo yang lebih besar umumnya menunjukkan sinyal lebih kuat dan jarak transmisi lebih jauh."
  },
  {
    "category": "WLAN BASICS",
    "q": "Proses menumpangkan informasi pada gelombang pembawa dengan mengubah amplitudo, frekuensi, atau fase pembawa mengikuti sinyal baseband disebut ...",
    "options": [
      "Demodulasi",
      "Modulasi",
      "Channel bonding",
      "Source coding"
    ],
    "answer": 1,
    "explanation": "Modulasi mengubah amplitudo, frekuensi, atau fase carrier sesuai sinyal baseband (jenisnya AM, FM, PM). Demodulasi adalah proses kebalikannya di penerima."
  },
  {
    "category": "WLAN BASICS",
    "q": "Di pita 2.4 GHz, kanal yang umumnya tidak saling tumpang tindih (non-overlapping) adalah ...",
    "options": [
      "1, 2, 3",
      "2, 4, 6",
      "1, 6, 11",
      "3, 7, 10"
    ],
    "answer": 2,
    "explanation": "Pita 2.4 GHz terdiri dari 14 kanal 20 MHz yang saling tumpang tindih. Kombinasi kanal yang tidak tumpang tindih adalah 1, 6, dan 11."
  },
  {
    "category": "WLAN BASICS",
    "q": "Sebuah AP sering mengalami retransmisi karena gangguan kanal. Apa dampaknya pada channel utilization yang efektif?",
    "options": [
      "Meningkat karena kanal selalu sibuk",
      "Tidak berubah",
      "Menurun karena tabrakan dan backoff memperpanjang waktu menunggu dan menurunkan tingkat okupansi kanal efektif",
      "Menjadi 0 persen selamanya"
    ],
    "answer": 2,
    "explanation": "Interferensi memperbanyak tabrakan dan backoff. Pengirim harus mengirim ulang setelah backoff sehingga waktu menganggur bertambah dan pemanfaatan kanal untuk data berguna turun."
  },
  {
    "category": "WLAN BASICS",
    "q": "Empat aspek peningkatan laju WLAN adalah modulasi, jumlah carrier, lebar kanal, dan ...",
    "options": [
      "Jumlah VLAN",
      "Panjang kabel",
      "Jumlah spatial stream (MIMO)",
      "Jumlah SSID"
    ],
    "answer": 2,
    "explanation": "Empat sumber peningkatan laju: skema modulasi yang lebih baik (QAM), multi-carrier (OFDM), channel bonding (lebar kanal), dan jumlah spatial stream (MIMO)."
  },
  {
    "category": "WLAN BASICS",
    "q": "Pada OFDM, subcarrier boleh saling tumpang tindih tanpa saling mengganggu karena ...",
    "options": [
      "Setiap subcarrier memakai kabel terpisah",
      "Subcarrier bersifat ortogonal: saat satu subcarrier mencapai puncak amplitudo, subcarrier lain bernilai nol",
      "Semua subcarrier memakai fase yang sama",
      "Subcarrier hanya dipakai satu per satu"
    ],
    "answer": 1,
    "explanation": "Inti OFDM adalah ortogonalitas. Puncak satu subcarrier bertepatan dengan nilai nol subcarrier lain sehingga tidak ada interferensi walau spektrumnya tumpang tindih."
  },
  {
    "category": "WLAN BASICS",
    "q": "Berapa bit data yang dibawa tiap simbol pada modulasi 1024-QAM dan 4096-QAM?",
    "options": [
      "6 bit dan 8 bit",
      "10 bit dan 12 bit",
      "8 bit dan 10 bit",
      "12 bit dan 14 bit"
    ],
    "answer": 1,
    "explanation": "Jumlah simbol = 2^n. 1024 = 2^10 sehingga 10 bit per simbol. 4096 = 2^12 sehingga 12 bit per simbol. 4096-QAM dipakai Wi-Fi 7."
  },
  {
    "category": "WLAN BASICS",
    "q": "Pada channel bonding Wi-Fi, pernyataan yang benar adalah ...",
    "options": [
      "AP secara default beroperasi di kanal 160 MHz",
      "Kanal primer dan sekunder selalu dipakai untuk paket manajemen bersamaan",
      "Dua kanal 20 MHz yang berdekatan dapat digabung menjadi 40 MHz, dan paket manajemen dikirim di kanal primer",
      "Pita 6 GHz tidak mendukung channel bonding"
    ],
    "answer": 2,
    "explanation": "Default AP memakai 20 MHz. Kanal 20 MHz berdekatan dapat digabung menjadi 40, 80, 160 MHz. Pada 6 GHz bisa sampai 320 MHz. Paket manajemen hanya dikirim pada kanal primer, bukan sekunder."
  },
  {
    "category": "WLAN BASICS",
    "q": "Sebuah sistem MIMO 3x2 (3 antena pemancar, 2 antena penerima) paling banyak mengirim berapa spatial stream?",
    "options": [
      "2",
      "1",
      "3",
      "5"
    ],
    "answer": 0,
    "explanation": "Jumlah spatial stream maksimal sama dengan jumlah antena terkecil di antara pemancar dan penerima. min(3,2) = 2."
  },
  {
    "category": "WLAN BASICS",
    "q": "Fitur yang pertama kali dikenalkan pada 802.11ax (Wi-Fi 6) dan memungkinkan banyak pengguna berbagi kanal dengan membagi subcarrier menjadi resource unit (RU) adalah ...",
    "options": [
      "OFDMA",
      "MLO",
      "4096-QAM",
      "Kanal 320 MHz"
    ],
    "answer": 0,
    "explanation": "Wi-Fi 6 memperkenalkan OFDMA. Bandwidth dibagi menjadi RU yang dialokasikan ke pengguna berbeda sehingga banyak pengguna bisa mengirim bersamaan dalam satu segmen waktu. Uplink MU-MIMO juga baru pada 802.11ax."
  },
  {
    "category": "WLAN BASICS",
    "q": "Standar 802.11 yang dipetakan ke Wi-Fi 7 dan memiliki laju teoretis maksimum sekitar 23 Gbps adalah ...",
    "options": [
      "802.11be",
      "802.11n",
      "802.11ac",
      "802.11ax"
    ],
    "answer": 0,
    "explanation": "802.11be (Wi-Fi 7) mendukung pita 6 GHz, 4096-QAM, MRU, MLO, dan laju hingga sekitar 23 Gbps. 802.11ax (Wi-Fi 6) hingga 9.6 Gbps, 802.11ac 6.9 Gbps, 802.11n 600 Mbps."
  },
  {
    "category": "WLAN BASICS",
    "q": "Berikut dua node A dan C berada dalam jangkauan B, tetapi A dan C tidak saling mendengar. Jika A dan C mengirim ke B bersamaan, terjadi tabrakan di B. Masalah ini disebut ...",
    "options": [
      "Exposed node",
      "Co-channel interference",
      "Channel bonding",
      "Hidden node"
    ],
    "answer": 3,
    "explanation": "Hidden node: dua node tidak dapat saling mendeteksi, tetapi berada dalam jangkauan node ketiga sehingga tabrakan terjadi di node tengah. Pada exposed node, node menunda kirim padahal sebenarnya tidak akan menimbulkan tabrakan. Mekanisme RTS/CTS dengan NAV membantu mengatasi hidden node."
  },
  {
    "category": "WLAN BASICS",
    "q": "Urutan kerja CSMA/CA yang benar saat stasiun ingin mengirim adalah ...",
    "options": [
      "Cek kanal idle - tunggu IFS - kirim frame data - tunggu ACK; stasiun lain menandai kanal sibuk dan menunda",
      "Kirim data - cek kanal - tunggu IFS - tunggu ACK",
      "Tunggu ACK - kirim data - cek kanal",
      "Deteksi tabrakan saat kirim - hentikan transmisi - kirim jam signal"
    ],
    "answer": 0,
    "explanation": "Stasiun memeriksa apakah kanal idle, menunggu IFS, mengirim frame, lalu menunggu ACK. Stasiun lain yang mendengar frame menandai kanal sibuk dan menunda. Jika kanal sibuk, stasiun menunggu dan melakukan backoff."
  },
  {
    "category": "WLAN BASICS",
    "q": "Pada rumus laju perangkat, bila modulasi ditingkatkan dari 64-QAM menjadi 1024-QAM (parameter lain tetap), faktor yang naik adalah ...",
    "options": [
      "Jumlah spatial stream",
      "Jumlah bit per subcarrier (bit per simbol)",
      "Lebar kanal",
      "Jumlah antena"
    ],
    "answer": 1,
    "explanation": "Laju = jumlah spatial stream x bit per subcarrier x coding rate x jumlah subcarrier valid / (panjang simbol + GI). Modulasi lebih tinggi menaikkan bit per subcarrier (6 menjadi 10)."
  },
  {
    "category": "WLAN NETWORK ARCHITECTURE",
    "q": "Gedung kampus besar memakai arsitektur WAC + Fit AP. Keuntungan utama arsitektur ini dibanding AP berdiri sendiri adalah ...",
    "options": [
      "Setiap AP dikonfigurasi dan dipelihara terpisah",
      "AP tidak membutuhkan alamat IP",
      "Tidak ada kebutuhan tunnel",
      "WAC mengelola, mengontrol, dan mengonfigurasi banyak AP secara terpusat sehingga operasi dan pemeliharaan jauh lebih mudah"
    ],
    "answer": 3,
    "explanation": "Pada arsitektur terpusat, WAC mengelola Fit AP secara terpusat melalui tunnel CAPWAP, meningkatkan efisiensi O&M untuk WLAN skala besar."
  },
  {
    "category": "WLAN NETWORK ARCHITECTURE",
    "q": "Urutan umum cara kerja WLAN pada arsitektur WAC + Fit AP adalah ...",
    "options": [
      "STA terhubung - AP dapat IP - WAC mengirim konfigurasi - tunnel dibentuk",
      "WAC mengirim konfigurasi - STA terhubung - AP dapat IP - tunnel dibentuk",
      "Tunnel dibentuk - STA terhubung - AP dapat IP - WAC mengirim konfigurasi",
      "AP dapat IP dan menemukan WAC, membentuk tunnel CAPWAP - WAC mengirim konfigurasi WLAN ke AP - STA terhubung dan mengakses jaringan"
    ],
    "answer": 3,
    "explanation": "Fit AP harus online terlebih dahulu: mendapat IP, menemukan WAC, membangun tunnel. Setelah itu WAC mengirim konfigurasi layanan WLAN ke AP, baru STA bisa terhubung ke sinyal dan mengakses jaringan."
  },
  {
    "category": "WLAN NETWORK ARCHITECTURE",
    "q": "Tahapan AP onboarding yang benar adalah ...",
    "options": [
      "Tunnel CAPWAP, alokasi IP, kontrol akses AP, upgrade software, pengiriman konfigurasi, pemeliharaan tunnel",
      "Upgrade software, alokasi IP, tunnel, akses AP",
      "Alokasi IP, pembentukan tunnel CAPWAP, kontrol akses AP, upgrade software AP, pengiriman konfigurasi, pemeliharaan tunnel",
      "Pengiriman konfigurasi, alokasi IP, tunnel"
    ],
    "answer": 2,
    "explanation": "Urutan resmi: alokasi IP untuk AP, pembentukan tunnel CAPWAP, kontrol akses AP (Join Request/Response), upgrade software AP, pengiriman konfigurasi, lalu pemeliharaan tunnel (Keepalive/Echo)."
  },
  {
    "category": "WLAN NETWORK ARCHITECTURE",
    "q": "Mode AP memperoleh alamat IP yang tidak mencakup ...",
    "options": [
      "Static (manual)",
      "NAT Server",
      "DHCP",
      "SLAAC (hanya IPv6)"
    ],
    "answer": 1,
    "explanation": "AP dapat memperoleh IP secara statis, DHCP, atau SLAAC (hanya IPv6). NAT Server adalah fitur NAT untuk memetakan server internal, bukan cara memperoleh IP."
  },
  {
    "category": "WLAN NETWORK ARCHITECTURE",
    "q": "AP dan WAC berada di subnet yang berbeda dan AP tidak dapat menemukan WAC lewat broadcast. Metode penemuan WAC yang masih bisa dipakai adalah ...",
    "options": [
      "Broadcast Discovery Request",
      "ARP request ke WAC",
      "DHCP Option 43 (alamat WAC dikirim bersama DHCP Offer), DNS, atau daftar IP WAC statis",
      "Ping ke gateway"
    ],
    "answer": 2,
    "explanation": "Broadcast Discovery Request hanya menjangkau WAC di broadcast domain yang sama. Untuk beda segmen dapat memakai DHCP Option 43, DNS (nama domain WAC), atau konfigurasi statis daftar alamat WAC."
  },
  {
    "category": "WLAN NETWORK ARCHITECTURE",
    "q": "Tunnel CAPWAP antara AP dan WAC terdiri dari ...",
    "options": [
      "Dua tunnel: control tunnel (UDP 5246, paket Echo) dan data tunnel (UDP 5247, paket Keepalive)",
      "Satu tunnel TCP 80",
      "Dua tunnel TCP 22 dan 23",
      "Tidak ada, memakai VLAN saja"
    ],
    "answer": 0,
    "explanation": "CAPWAP memiliki control tunnel untuk paket kontrol (keep-alive-nya memakai Echo UDP 5246) dan data tunnel yang membawa data layanan, dengan paket Keepalive pada UDP 5247."
  },
  {
    "category": "WLAN NETWORK ARCHITECTURE",
    "q": "Pada tahap kontrol akses AP, metode otentikasi AP oleh WAC yang tersedia adalah ...",
    "options": [
      "Hanya password console",
      "Non-authentication, otentikasi MAC address, atau otentikasi SN (serial number)",
      "Hanya RADIUS",
      "Otentikasi 802.1X STA"
    ],
    "answer": 1,
    "explanation": "WAC dapat memverifikasi AP lewat whitelist MAC address, whitelist SN, atau tanpa otentikasi (ap auth-mode mac-auth, sn-auth, no-auth)."
  },
  {
    "category": "WLAN NETWORK ARCHITECTURE",
    "q": "Versi software AP berbeda dengan versi yang diatur di WAC saat AP join. Apa yang terjadi?",
    "options": [
      "AP ditolak selamanya",
      "WAC mengubah versinya mengikuti AP",
      "WAC mematikan AP",
      "AP mengunduh software dari WAC (Image Data Request/Response), upgrade, lalu restart dan online kembali"
    ],
    "answer": 3,
    "explanation": "Pada tahap AP software upgrade, AP membandingkan versi. Jika berbeda dan mode upgrade otomatis dikonfigurasi, AP mengunduh versi dari WAC, upgrade, restart, dan online lagi."
  },
  {
    "category": "WLAN NETWORK ARCHITECTURE",
    "q": "Tahap akses STA ke WLAN yang benar urutannya adalah ...",
    "options": [
      "Association - scanning - link authentication",
      "Link authentication - association - scanning",
      "Association - link authentication - scanning",
      "Scanning - link authentication - association - (otentikasi akses lanjutan) - akses jaringan"
    ],
    "answer": 3,
    "explanation": "STA melakukan scanning (aktif dengan Probe Request atau pasif mendengar Beacon), link authentication (open system atau shared key), lalu association (negosiasi layanan, diteruskan AP ke WAC), kemudian akses jaringan."
  },
  {
    "category": "WLAN NETWORK ARCHITECTURE",
    "q": "STA mengirim Probe Request tanpa SSID (null SSID) pada setiap kanal. Tujuannya adalah ...",
    "options": [
      "Memindai untuk mengetahui jaringan nirkabel apa saja yang tersedia, dan semua AP yang menerima akan membalas Probe Response",
      "Menghubungi AP dengan SSID tertentu saja",
      "Mengotentikasi ke WAC",
      "Memutus asosiasi"
    ],
    "answer": 0,
    "explanation": "Pada active scanning ada dua jenis: Probe Request berisi SSID (hanya AP dengan SSID sama yang menjawab) dan Probe Request tanpa SSID (null) yang dijawab semua AP dengan informasi layanan nirkabelnya."
  },
  {
    "category": "WLAN NETWORK ARCHITECTURE",
    "q": "Pada WLAN off-path, bandwidth WAC sering menjadi bottleneck karena semua data pengguna melewati WAC. Solusi yang tepat adalah ...",
    "options": [
      "Tunnel forwarding, seluruh data lewat WAC",
      "Menonaktifkan CAPWAP",
      "Direct forwarding, data layanan diteruskan langsung oleh AP ke jaringan atas tanpa enkapsulasi CAPWAP dan tidak lewat WAC",
      "Menghapus VAP"
    ],
    "answer": 2,
    "explanation": "Pada direct (local) forwarding, AP meneruskan paket data pengguna langsung ke jaringan tanpa tunnel CAPWAP, sehingga WAC tidak jadi bottleneck. Tunnel forwarding (centralized) membawa semua data lewat WAC dan cocok untuk kontrol keamanan terpusat."
  },
  {
    "category": "WLAN NETWORK ARCHITECTURE",
    "q": "Profil WLAN pada WAC yang dipakai untuk menetapkan country code (regulasi daya pancar dan kanal) adalah ...",
    "options": [
      "SSID profile",
      "Security profile",
      "Regulatory domain profile",
      "VAP profile"
    ],
    "answer": 2,
    "explanation": "Regulatory domain profile menyimpan country code yang menentukan atribut radio seperti daya transmisi dan kanal yang diperbolehkan di suatu negara."
  },
  {
    "category": "WLAN NETWORK ARCHITECTURE",
    "q": "Pengaturan mode forwarding data (direct-forward atau tunnel) dan service VLAN dilakukan pada ...",
    "options": [
      "Regulatory domain profile",
      "VAP profile",
      "SSID profile",
      "Security profile"
    ],
    "answer": 1,
    "explanation": "VAP profile menetapkan parameter seperti forward-mode dan service-vlan, serta mengikat SSID profile dan security profile. VAP profile kemudian diikat ke AP group dengan perintah vap-profile ... wlan ... radio."
  },
  {
    "category": "WLAN NETWORK ARCHITECTURE",
    "q": "Perintah pada WAC untuk menentukan interface sumber yang dipakai membentuk tunnel CAPWAP dengan AP adalah ...",
    "options": [
      "capwap source interface vlanif 100",
      "ap auth-mode mac-auth",
      "nat enable",
      "dhcp select relay"
    ],
    "answer": 0,
    "explanation": "WAC perlu alamat sumber atau interface sumber unik (loopback atau VLANIF) agar AP bisa membentuk tunnel CAPWAP. Perintahnya capwap source interface { loopback | vlanif }."
  },
  {
    "category": "WLAN NETWORK ARCHITECTURE",
    "q": "Setelah semua profil dikonfigurasi, indikator berikut yang menunjukkan AP sudah online normal dan VAP berhasil dibuat adalah ...",
    "options": [
      "display ap all menunjukkan State \"fault\"",
      "display vap menunjukkan Status \"OFF\"",
      "display ap all menunjukkan State \"nor\" dan display vap ssid <nama> menunjukkan Status \"ON\"",
      "display ospf peer menunjukkan Full"
    ],
    "answer": 2,
    "explanation": "State \"nor\" (normal) pada display ap all berarti AP online. Pada display vap ssid <nama>, Status ON menandakan VAP berhasil dibuat di radio AP tersebut."
  },
  {
    "category": "WLAN NETWORK ARCHITECTURE",
    "q": "Tiga Fit AP memakai SSID \"Kampus-Net\" yang sama dan pengguna berpindah ruangan tanpa terputus. Konsep WLAN yang diterapkan adalah ...",
    "options": [
      "ESS (Extended Service Set) yang terdiri dari beberapa BSS berBSSID berbeda dengan ESSID sama",
      "Satu BSS dengan satu BSSID untuk ketiga AP",
      "Ad hoc / IBSS tanpa AP",
      "Fat AP otonom tanpa WAC"
    ],
    "answer": 0,
    "explanation": "Setiap AP membentuk BSS dengan BSSID sendiri. Beberapa BSS yang memakai ESSID yang sama membentuk ESS sehingga STA dapat roaming. Mode infrastruktur memakai AP, sedangkan ad hoc tidak."
  }
]
