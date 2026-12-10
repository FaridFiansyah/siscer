export const jarkomdatQuestions = [
  {
    "category": "IP ADDRESS",
    "q": "Pada header IPv4, field mana yang memberi tahu protokol lapisan Layer 4 (atau di atasnya) yang harus memproses data?",
    "options": [
      "hanya posisi fragmen untuk menyusun ulang paket yang terpecah",
      "batas umur paket",
      "cek error pada header saja",
      "Protocol"
    ],
    "answer": 3,
    "explanation": "Field Protocol (8 bit) menunjukkan protokol lapisan atas yang membawa payload, misalnya 6 = TCP, 17 = UDP, 1 = ICMP. TTL membatasi umur paket, Header Checksum cek error header, Fragment Offset untuk fragmentasi."
  },
  {
    "category": "IP ADDRESS",
    "q": "VLSM dari 192.168.10.0/24, urut dari kebutuhan host terbesar. Subnet A (IT) 50 host, Subnet B (HR) 25 host, Subnet C (Keuangan) 12 host. Prefix dan network untuk Subnet B (HR)?",
    "options": [
      "/26 = 64 alamat",
      "/28 cuma 14 host (kurang dari 25) dan alamat 32 masih di dalam blok Subnet A (0 sampai 63)",
      "192.168.10.64/27",
      "ukurannya benar"
    ],
    "answer": 2,
    "explanation": "Subnet A butuh 50 host, jadi /26 (64 alamat, 62 host) dan dapat 192.168.10.0/26 (alamat 0 sampai 63). Subnet B butuh 25 host, jadi /27 (32 alamat, 30 host). Alamat bebas berikutnya setelah blok A adalah 192.168.10.64, maka B = 192.168.10.64/27 (alamat 64 sampai 95). (Subnet C berikutnya 192.168.10.96/28.)"
  },
  {
    "category": "IP ADDRESS",
    "q": "Teknisi ping 127.0.0.1 dan berhasil. Kesimpulan teknis?",
    "options": [
      "ping loopback tidak keluar dari host",
      "Sistem perangkat lunak jaringan (TCP/IP stack) pada perangkat lokal berfungsi dengan baik meskipun kabel jaringan tidak terpasang",
      "paket loopback tidak melewati interface fisik",
      "yang di-ping adalah angka IP"
    ],
    "answer": 1,
    "explanation": "127.0.0.1 adalah alamat loopback. Paket tidak keluar dari host, jadi hanya menguji TCP/IP stack lokal. Tidak membuktikan kabel, switch, gateway, DHCP, atau DNS."
  },
  {
    "category": "IP ADDRESS",
    "q": "Pernyataan paling tepat yang membedakan IP Public dan IP Private?",
    "options": [
      "IP Public dan Private sama-sama IPv4 32 bit",
      "IP Private yang hanya dipakai di LAN dan tidak diroute di backbone Internet",
      "IP Public dialokasikan oleh IANA agar unik secara global di Internet, sedangkan IP Private digunakan di jaringan internal dan memerlukan NAT untuk mengakses Internet",
      "IP Public dialokasikan terkoordinasi (IANA/RIR/ISP)"
    ],
    "answer": 2,
    "explanation": "IP Public unik global (alokasi dari IANA lewat RIR/ISP). IP Private (10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16) tidak diroute di Internet, jadi perlu NAT. Opsi a salah (128 bit vs 32 bit itu beda IPv6 vs IPv4). Opsi b terbalik. Opsi d salah karena IP Public bukan gratis bebas pakai."
  },
  {
    "category": "IP ADDRESS",
    "q": "Kenapa Router R1 harus dikonfigurasi sebagai DHCP Relay Agent supaya DHCP Client dapat IP dari DHCP Server?",
    "options": [
      "Kabel serial tidak ada hubungannya dengan DHCP",
      "Karena DHCP Client dan DHCP Server berada pada broadcast domain yang berbeda, sedangkan router secara default tidak meneruskan paket broadcast DHCP DISCOVER",
      "DHCP IPv4 memakai IPv4",
      "DHCP memakai UDP port 67/68"
    ],
    "answer": 1,
    "explanation": "DHCP DISCOVER adalah broadcast dan router memblokir broadcast. Relay agent mengubahnya jadi unicast ke DHCP Server di broadcast domain lain."
  },
  {
    "category": "IP ADDRESS",
    "q": "PC Client 192.168.1.5/24 akses Server Internet 8.8.8.8. Jalur: PC -> Home Router (LAN 192.168.1.1, WAN 192.168.0.2) -> ONU/Modem ISP (LAN 192.168.0.1, WAN 100.100.0.15) -> Server. Berapa kali NAT dan IP mana yang jadi IP Public?",
    "options": [
      "PC",
      "192.168.0.1 dan 192.168.1.1 adalah alamat LAN (sisi dalam) router/ONU",
      "NAT-nya ada 2 kali",
      "Terjadi 2 kali translasi (ke 192.168.0.2 lalu ke 100.100.0.15); alamat IP Public adalah 100.100.0.15"
    ],
    "answer": 3,
    "explanation": "NAT pertama di Home Router: 192.168.1.5 jadi 192.168.0.2 (WAN router). NAT kedua di ONU: 192.168.0.2 jadi 100.100.0.15 (WAN ONU). Alamat yang dilihat server di sisi Internet adalah 100.100.0.15."
  },
  {
    "category": "IP ADDRESS",
    "q": "Makna alamat khusus 0.0.0.0 pada tabel routing / inisialisasi klien?",
    "options": [
      "Broadcast kelas A berbentuk x.255.255.255",
      "Seluruh blok 127.0.0.0/8 adalah loopback",
      "Merepresentasikan seluruh jaringan (default route) pada tabel routing, serta dapat digunakan sebagai source address saat klien belum memiliki IP",
      "0.0.0.0/8 adalah blok khusus (reserved)"
    ],
    "answer": 2,
    "explanation": "0.0.0.0/0 = default route. 0.0.0.0 juga dipakai sebagai source saat klien belum punya IP (contoh paket DHCP DISCOVER). Bukan broadcast kelas A dan bukan loopback."
  },
  {
    "category": "IP ROUTING",
    "q": "Forwarding PC1 ke PC2. Perubahan header apa saat R1 meneruskan paket ke R2 (Hop 2)?",
    "options": [
      "IP tidak berubah selama tidak ada NAT",
      "Source IP tidak berubah jadi 10.0.12.1",
      "Source MAC berubah menjadi MAC_C dan Destination MAC berubah menjadi MAC_D, sedangkan Source IP dan Destination IP tetap",
      "Src MAC_A adalah MAC PC1"
    ],
    "answer": 2,
    "explanation": "Di setiap hop, header Layer 2 ditulis ulang: Src MAC = MAC interface keluar R1 (MAC_C), Dst MAC = MAC interface R2 (MAC_D). Header IP (src 192.168.1.2, dst 192.168.2.2) tidak berubah selama tidak ada NAT."
  },
  {
    "category": "IP ROUTING",
    "q": "Router RTA belajar dua rute ke 10.0.0.0/30: static preference 60, OSPF preference 10. Rute mana yang dipasang ke tabel routing?",
    "options": [
      "OSPF route, karena memiliki nilai preference lebih kecil (10 < 60) yang menandakan prioritas lebih tinggi",
      "Metric 0 bukan dasar pemilihan antar protokol",
      "Static tidak otomatis mengalahkan dinamis",
      "Tidak dipasang bersamaan"
    ],
    "answer": 0,
    "explanation": "Untuk prefix yang sama, router memilih rute dengan preference (administrative distance) terkecil. 10 lebih kecil dari 60, jadi OSPF menang. Rute static tetap jadi cadangan."
  },
  {
    "category": "IP ROUTING",
    "q": "Kenapa static routing lewat beberapa router harus dikonfigurasi untuk arah berangkat (forward) dan arah kembali (return)?",
    "options": [
      "Soal ini tentang static routing",
      "Preference default static di Huawei 60",
      "Karena proses penerusan paket bersifat hop-by-hop dan komunikasi data umumnya bersifat dua arah (bidirectional)",
      "Direct route berlaku untuk semua paket IP"
    ],
    "answer": 2,
    "explanation": "Setiap router memutuskan sendiri next-hop. Kalau paket balasan tidak punya rute kembali, komunikasi gagal (ping Request sampai tapi Reply hilang). Static route tidak dipelajari otomatis."
  },
  {
    "category": "IP ROUTING",
    "q": "Summary route CIDR (mask paling panjang) dari 192.168.0.0/24, 192.168.1.0/24, 192.168.2.0/24, 192.168.3.0/24?",
    "options": [
      "192.168.0.0/22",
      "/23 hanya mencakup 2 jaringan /24 (192.168.0.0 dan 192.168.1.0)",
      "/16 mencakup 256 jaringan /24",
      "/24 hanya mencakup 1 jaringan"
    ],
    "answer": 0,
    "explanation": "Oktet ketiga 0, 1, 2, 3 = 00000000 sampai 00000011. Dua bit terakhir berubah, jadi 22 bit pertama sama (16 + 6). Hasil 192.168.0.0/22 mencakup tepat 4 jaringan /24."
  },
  {
    "category": "IP ROUTING",
    "q": "Bagaimana R1 memperoleh entri rute ke 10.1.1.0/24 dan 20.1.1.0/24? (tabel routing R1: keduanya Direct)",
    "options": [
      "Di tabel",
      "Sumber static hanya untuk 30.1.1.0/24",
      "Tidak ada default route 0.0.0.0/0 di tabel",
      "Dihasilkan secara otomatis oleh router karena jaringan terhubung langsung (Direct route) pada interface yang status fisik dan protokolnya Up"
    ],
    "answer": 3,
    "explanation": "Di tabel R1 kolom Source dua rute itu \"Direct\", artinya jaringan yang terhubung langsung ke interface R1 (GE0/0/0 dan GE0/0/1). Bukan OSPF, bukan static (30.1.1.0 yang static, 40.1.1.0 yang OSPF)."
  },
  {
    "category": "IP ROUTING",
    "q": "Syarat mutlak agar direct route suatu interface terpasang di tabel routing?",
    "options": [
      "Syaratnya bukan nilai preference",
      "Status fisik (physical status) dan status protokol (protocol status) interface tersebut keduanya harus dalam kondisi Up",
      "ospf enable terkait OSPF",
      "Direct route tidak punya next-hop (terhubung langsung)"
    ],
    "answer": 1,
    "explanation": "Direct route otomatis muncul kalau interface punya IP address dan statusnya Up/Up. Tidak perlu perintah OSPF atau nilai preference khusus."
  },
  {
    "category": "IP ROUTING",
    "q": "Kenapa di RTB ditambahkan \"ip route-static 10.1.0.0 16 NULL0\"? (RTB punya default route ke RTA, RTA punya summary 10.1.0.0/16 balik ke RTB)",
    "options": [
      "Rute nyata /24 (10.1.1.0 sampai 10.1.10.0) tetap dipakai karena prefix lebih spesifik menang (longest match)",
      "Perintah NULL0 itu tidak mengubah preference rute /24 mana pun",
      "Meneruskan paket tidak dikenal ke Internet itu fungsi default route 0.0.0.0 ke 12.1.1.1 yang sudah ada di RTB",
      "Untuk mencegah routing loop dengan membuang paket yang ditujukan ke subnet tidak aktif dalam rentang 10.1.0.0/16 berdasarkan aturan Longest Prefix Match"
    ],
    "answer": 3,
    "explanation": "Paket ke subnet 10.1.x.0 yang tidak ada di RTB akan ikut default route ke RTA, lalu RTA mengirim balik ke RTB (summary 10.1.0.0/16), terjadi loop. Route 10.1.0.0/16 ke NULL0 membuang paket itu. Subnet nyata (10.1.1.0/24 dst) tetap jalan karena prefix lebih spesifik menang (longest match)."
  },
  {
    "category": "IP ROUTING",
    "q": "Metode A (Router Sub-interface): jenis link yang wajib dikonfigurasi pada port SW1 yang terhubung ke GE0/0/1 R1?",
    "options": [
      "Trunk port yang mengizinkan lewatnya frame bertag VLAN 10 dan VLAN 20",
      "Access port hanya membawa 1 VLAN tanpa tag",
      "VLANIF itu bagian Metode B (L3 switch)",
      "Loopback bukan link fisik ke router dan tanpa 802.1Q tidak bisa membawa tag VLAN"
    ],
    "answer": 0,
    "explanation": "Satu link fisik R1-SW1 membawa dua VLAN (sub-interface GE0/0/1.10 dan .20), jadi port SW1 harus trunk (802.1Q) dengan VLAN 10 dan 20 diizinkan. Access port hanya 1 VLAN tanpa tag."
  },
  {
    "category": "OSPF ROUTING",
    "q": "OSPF multi-area (Huawei VRP): router ABR, GE0/0/0 di 10.1.12.0/30 (Area 0), GE0/0/1 di 10.1.23.0/30 (Area 1). Aturan perintah network yang tepat?",
    "options": [
      "Satu proses ospf 1 yang sama",
      "Subnet di area non-backbone tidak terdeteksi otomatis",
      "Mendeklarasikan 10.1.23.0 di area 0 membuat interface itu masuk Area 0",
      "Masing-masing subnet dideklarasikan di dalam view area-nya sendiri, yaitu 10.1.12.0 pada area 0 dan 10.1.23.0 pada area 1"
    ],
    "answer": 3,
    "explanation": "Di Huawei: masuk \"ospf 1\", lalu \"area 0\" -> \"network 10.1.12.0 0.0.0.3\", kemudian \"area 1\" -> \"network 10.1.23.0 0.0.0.3\". Satu proses OSPF yang sama, area ditentukan dari view tempat network dideklarasikan. Kedua subnet harus dideklarasikan, tidak otomatis terdeteksi."
  },
  {
    "category": "OSPF ROUTING",
    "q": "Perbedaan tahapan awal router link-state (OSPF) dibanding distance-vector sebelum informasi jalur diproses jadi tabel routing?",
    "options": [
      "Router link-state harus membangun hubungan neighbor terlebih dahulu melalui pertukaran paket Hello sebelum bertukar LSA, sedangkan distance-vector langsung bertukar tabel routing",
      "Neighbor OSPF ditemukan otomatis lewat Hello",
      "link-state justru menyimpan seluruh topologi di LSDB",
      "ASBR itu untuk redistribusi rute eksternal"
    ],
    "answer": 0,
    "explanation": "OSPF: Hello -> neighbor/adjacency -> tukar LSA -> LSDB -> SPF -> tabel routing. Distance-vector (RIP) langsung kirim isi tabel routing ke tetangga."
  },
  {
    "category": "OSPF ROUTING",
    "q": "Topologi OSPF multi-area (R1 Area 1, R2 ABR, R3 backbone, R4 ABR, R5 ASBR di Area 2). Link di salah satu segmen Area 1 gagal. Manfaat utama multi-area bagi router di Area 0 dan Area 2?",
    "options": [
      "OSPF tidak beralih ke static otomatis",
      "ABR tidak menghentikan Hello ke Area 0",
      "Dampak perubahan topologi dan proses LSA flooding dibatasi hanya di dalam Area 1 sehingga tidak membebani router di Area 0 dan Area 2 dengan kalkulasi ulang SPF",
      "LSDB Area 0 dan Area 2 tidak menghapus rute Area 1 tanpa konvergensi"
    ],
    "answer": 2,
    "explanation": "Perubahan topologi detail hanya diflood di dalam area-nya. ABR meringkas/menyembunyikan detail itu dari area lain, jadi SPF di Area 0 dan Area 2 tidak terpicu. (Di screenshot pilihan c sudah terpilih.)"
  },
  {
    "category": "OSPF ROUTING",
    "q": "Interface GE0/0/0 tidak boleh pernah ikut pemilihan DR/BDR (selalu DROther). Perintah yang diterapkan?",
    "options": [
      "Router ID tidak menentukan eligibility DR/BDR",
      "Cost hanya memengaruhi pemilihan jalur",
      "Prioritas 255 justru yang tertinggi",
      "Mengatur nilai prioritas interface menjadi 0 menggunakan perintah ospf dr-priority 0"
    ],
    "answer": 3,
    "explanation": "DR priority 0 membuat router tidak eligible jadi DR/BDR. Priority 255 malah paling tinggi. Cost hanya mempengaruhi metrik jalur, Router ID tidak ada hubungannya dengan eligibility."
  },
  {
    "category": "IPv6 ADDRESSING",
    "q": "Perbedaan utama Multicast dan Anycast pada IPv6 berdasarkan diagram?",
    "options": [
      "Multicast mengirimkan paket ke seluruh node yang tergabung dalam grup tujuan, sedangkan Anycast mengirimkan paket hanya ke satu node terdekat (berdasarkan metric routing) di antara beberapa node yang berbagi alamat yang sama",
      "Multicast bukan one-to-one dan Anycast bukan one-to-all",
      "multicast ff00::/8",
      "Pengganti ARP di IPv6 adalah NDP (NS/NA)"
    ],
    "answer": 0,
    "explanation": "Multicast = one-to-many (prefix ff00::/8). Anycast = one-to-nearest (alamat unicast yang dipasang di beberapa node, contoh DNS root/CDN). Opsi lain salah: multicast bukan one-to-one, multicast prefix ff00::/8 (bukan 2000::/3), bukan pengganti ARP."
  },
  {
    "category": "IPv6 ADDRESSING",
    "q": "IPv6 tidak mengenal Broadcast. Fungsi kirim ke seluruh perangkat / seluruh router di segmen link lokal diganti alamat Multicast khusus, yaitu ....",
    "options": [
      "ff02::1 (All-Nodes Multicast) dan ff02::2 (All-Routers Multicast)",
      ":/10 itu link-local unicast",
      ":1 loopback dan :: alamat tidak ditentukan",
      ":/16 itu global unicast"
    ],
    "answer": 0,
    "explanation": "ff02::1 = semua node di link lokal, ff02::2 = semua router di link lokal. fe80::/10 itu link-local unicast, ::1 loopback, 2001:: global unicast."
  },
  {
    "category": "IPv6 ADDRESSING",
    "q": "Host baru terhubung ke jaringan IPv6, butuh info prefix + default gateway langsung tanpa menunggu siaran periodik router. Pesan ICMPv6 apa yang dikirim Host?",
    "options": [
      "RA dikirim oleh router",
      "Router Solicitation (RS - ICMPv6 Type 133) menuju alamat multicast All-Routers (ff02::2)",
      "NS tujuannya solicited-node multicast",
      ":1 itu loopback"
    ],
    "answer": 1,
    "explanation": "Host meminta RA lewat RS (Type 133) ke ff02::2. Router membalas dengan RA (Type 134) berisi prefix, MTU, gateway. RA dikirim oleh router, bukan host. NS/NA dipakai untuk resolusi alamat dan DAD, bukan menemukan router."
  },
  {
    "category": "IPv6 ADDRESSING",
    "q": "Di IPv4 pemetaan IP ke MAC pakai ARP. Di IPv6 fungsi itu digantikan pasangan pesan ICMPv6 ....",
    "options": [
      "Neighbor Solicitation (NS) dan Neighbor Advertisement (NA)",
      "Echo Request dan Reply itu ping (diagnostik)",
      "RS dan RA itu untuk router discovery",
      "Packet Too Big dan Time Exceeded itu pesan error"
    ],
    "answer": 0,
    "explanation": "NDP: NS (Type 135) menanyakan MAC dari sebuah IPv6, NA (Type 136) membalas dengan link-layer address. RS/RA untuk router discovery, Echo untuk ping."
  },
  {
    "category": "ACL",
    "q": "R&D (192.168.2.0/24) tetap boleh akses Internet dan server internal lain, tapi HANYA diblokir ke HTTP (TCP 80) dan HTTPS (TCP 443) di Server Keuangan 192.168.4.4. Jenis ACL dan rentang nomor?",
    "options": [
      "ARP-based ACL memfilter paket ARP/alamat MAC",
      "Layer 2 ACL (4000-4999) memfilter berdasar MAC/VLAN ID",
      "Basic ACL (2000-2999) hanya memfilter berdasar IP sumber",
      "Advanced ACL (nomor 3000 - 3999) karena mampu memfilter berdasarkan IP sumber, IP tujuan, jenis protokol TCP, dan nomor port tujuan"
    ],
    "answer": 3,
    "explanation": "Butuh filter berdasarkan tujuan + protokol + port, hanya Advanced ACL (3000-3999) yang bisa. Basic ACL (2000-2999) hanya IP sumber. Contoh: deny tcp source 192.168.2.0 0.0.0.255 destination 192.168.4.4 0 destination-port eq 80 / 443, lalu permit ip untuk sisanya."
  },
  {
    "category": "ACL",
    "q": "Server FTP 10.10.20.10 hanya boleh diakses subnet partner 203.0.113.0/24 di port kontrol FTP (TCP 21); ping (ICMP) dan protokol lain dari subnet partner ke server FTP harus diblokir. Susunan Advanced ACL 3001 yang paling sesuai?",
    "options": [
      "deny ip ada di rule 5 (dicek duluan)",
      "Source dan destination terbalik (10.10.20.10 sebagai sumber)",
      "rule 5 permit tcp source 203.0.113.0 0.0.0.255 destination 10.10.20.10 0 destination-port eq 21 diikuti rule 10 deny ip source 203.0.113.0 0.0.0.255 destination 10.10.20.10 0",
      "FTP kontrol memakai TCP 21"
    ],
    "answer": 2,
    "explanation": "Urutan penting (rule dicek dari nomor kecil). Permit spesifik TCP port 21 dulu, baru deny semua IP lain dari subnet itu ke server (termasuk ICMP). Opsi a: deny ip duluan jadi permit tidak pernah kena. Opsi b: arah source/destination terbalik dan bukan TCP. Opsi d: permit UDP, salah protokol."
  },
  {
    "category": "AAA",
    "q": "Perusahaan butuh sistem AAA terpusat (Authentication, Authorization, dan Accounting lengkap). Kombinasi protokol yang mendukung KETIGA fungsi AAA?",
    "options": [
      "RADIUS bisa",
      "HWTACACS bisa",
      "LDAP dan AD keduanya tidak mendukung Accounting",
      "RADIUS dan HWTACACS"
    ],
    "answer": 3,
    "explanation": "Dari tabel: RADIUS (UDP 1812/1813) mendukung Authentication + Authorization (digabung) + Accounting. HWTACACS (TCP 49) mendukung ketiganya terpisah. LDAP dan Active Directory tidak mendukung Accounting."
  },
  {
    "category": "AAA",
    "q": "Kenapa HWTACACS lebih unggul dari RADIUS saat butuh pemisahan kontrol perintah (command-level authorization) yang berdiri sendiri dari proses otentikasi?",
    "options": [
      "HWTACACS memakai TCP port 49",
      "RADIUS memakai server eksternal (RADIUS server)",
      "HWTACACS tetap memakai shared key dan otentikasi pengguna",
      "Karena HWTACACS menggunakan TCP port 49 dan memisahkan proses Authentication, Authorization, serta Accounting secara independen, sedangkan RADIUS menggunakan UDP dan menggabungkan Authentication dengan Authorization"
    ],
    "answer": 3,
    "explanation": "HWTACACS (Huawei TACACS+) memisahkan AAA, jadi otorisasi per perintah bisa dikontrol sendiri. RADIUS menggabungkan authentication dan authorization. Opsi a salah (HWTACACS pakai TCP, bukan UDP 1812). Opsi b dan c salah fakta."
  },
  {
    "category": "NETWORK SERVICES",
    "q": "Switch S1 jadi FTP Server (sudah \"ftp server enable\", akun lokal admin1 dengan service-type ftp, direktori flash:/) tapi koneksi FTP klien selalu ditolak saat autentikasi. Konfigurasi wajib apa yang terlewat?",
    "options": [
      "Mengatur privilege level pengguna lokal ke tingkat manajemen (level 3) dengan perintah 'local-user admin1 privilege level 3'",
      "'ssh client first-time enable' mengatur S1 saat jadi SSH client",
      "FTP standar memakai TCP port 21",
      "Telnet VTY untuk akses CLI jarak jauh"
    ],
    "answer": 0,
    "explanation": "Akun FTP di Huawei butuh privilege level 3 agar bisa login FTP dan akses file. Port FTP tetap TCP 21 (opsi c salah), SSH client dan Telnet VTY tidak relevan."
  },
  {
    "category": "NETWORK SERVICES",
    "q": "Audit menemukan FTP standar mengirim username, password, dan konfigurasi dalam plaintext. Protokol alternatif berbasis SSH yang direkomendasikan untuk transfer file konfigurasi dan OS lewat kanal terenkripsi?",
    "options": [
      "SFTP (Secure File Transfer Protocol) yang berjalan di atas koneksi SSH (default TCP port 22)",
      "STelnet adalah akses CLI terenkripsi berbasis SSH (TCP 22)",
      "TFTP memakai UDP 69",
      "HTTP tanpa TLS tidak terenkripsi"
    ],
    "answer": 0,
    "explanation": "SFTP = transfer file lewat SSH (TCP 22), terenkripsi. TFTP pakai UDP 69 tanpa autentikasi. HTTP port 80 tanpa TLS tidak aman."
  },
  {
    "category": "NAT",
    "q": "Universitas meng-host server e-learning di 192.168.1.10 port TCP 80 (jaringan kampus), mahasiswa dari Internet akses lewat IP publik 1.1.1.1 port 8080. Jenis NAT yang dikonfigurasi di router gerbang kampus?",
    "options": [
      "Destination NAT menggunakan fitur NAT Server (misalnya: nat server policy_web protocol tcp global 1.1.1.1 8080 inside 192.168.1.10 www)",
      "Source NAT dengan no-nat itu untuk mengecualikan trafik dari NAT (arah keluar)",
      "Source NAT dengan Easy IP mengubah IP sumber trafik keluar memakai IP interface",
      "NAT No-PAT juga Source NAT (arah keluar) dan tidak memetakan port 8080 ke 80 untuk server"
    ],
    "answer": 0,
    "explanation": "Koneksi dimulai dari luar ke server internal, jadi yang diterjemahkan adalah alamat tujuan (publik 1.1.1.1:8080 menjadi privat 192.168.1.10:80). Itu Destination NAT / NAT Server. Source NAT untuk trafik keluar."
  },
  {
    "category": "NAT",
    "q": "Konfigurasi Source NAT Huawei: address-group pool1 (section 1.1.1.10 sampai 1.1.1.15) mode pat, nat-policy rule source-address 192.168.1.0/24 action source-nat address-group pool1. Jenis translasi untuk trafik 192.168.1.0/24?",
    "options": [
      "No-PAT tidak menerjemahkan port",
      "NAT Server memakai perintah 'nat server' (arah masuk)",
      "Easy IP memakai IP interface keluar langsung tanpa address-group",
      "NAPT (Network Address and Port Translation), karena menggunakan address-group berisi rentang IP publik dengan mode PAT yang menerjemahkan IP sumber sekaligus nomor port"
    ],
    "answer": 3,
    "explanation": "\"mode pat\" pada address-group berarti port ikut diterjemahkan, itu NAPT (banyak IP privat berbagi sedikit IP publik). No-PAT hanya ubah IP tanpa port. NAT Server itu arah masuk."
  },
  {
    "category": "CSMA/CD vs CSMA/CA",
    "q": "Kenapa CSMA/CD (Ethernet kabel klasik) tidak bisa dipakai di WLAN IEEE 802.11 sehingga diganti CSMA/CA?",
    "options": [
      "WLAN memakai media udara (radio)",
      "Perangkat nirkabel punya lapisan MAC (802.11 MAC)",
      "Bukan soal pita frekuensi",
      "Karena perangkat nirkabel umumnya menggunakan satu radio (single transceiver) sehingga tidak dapat memancarkan sinyal sekaligus mendeteksi tabrakan pada frekuensi yang sama saat transmisi berlangsung"
    ],
    "answer": 3,
    "explanation": "Radio nirkabel half-duplex pada satu frekuensi, tidak bisa kirim sambil mendengar tabrakan. Ditambah masalah hidden node dan exposed node. Karena itu WLAN pakai pencegahan tabrakan (CSMA/CA) bukan deteksi."
  },
  {
    "category": "CSMA/CD vs CSMA/CA",
    "q": "Pernyataan paling tepat tentang perbedaan CSMA/CD dan CSMA/CA terkait penanganan potensi tabrakan?",
    "options": [
      "Hidden node adalah masalah WLAN yang dibantu CSMA/CA",
      "contention window acak (backoff) sebelum kirim itu ciri CSMA/CA",
      "CSMA/CD mendeteksi tabrakan ketika sinyal sedang dikirimkan dan langsung menghentikan transmisi, sedangkan CSMA/CA berupaya mencegah tabrakan sebelum pengiriman melalui jeda IFS, random backoff, serta verifikasi penerimaan menggunakan frame ACK",
      "frame ACK itu ciri CSMA/CA"
    ],
    "answer": 2,
    "explanation": "CD = deteksi saat kirim lalu stop + jam signal + backoff. CA = cegah sebelum kirim (carrier sense, IFS, random backoff) dan konfirmasi dengan ACK."
  },
  {
    "category": "WLAN (WAC/Fit AP)",
    "q": "SSID \"Lab-Elektro\" sudah dibuat di WAC (Service VLAN 20, topologi Layer 3 Off-Path), tapi SSID tidak muncul di smartphone dekat Fit AP. Fit AP belum registrasi ke WAC karena beda segmen jaringan. Langkah perbaikan utama?",
    "options": [
      "Mengonfigurasi mekanisme penemuan alamat IP WAC (seperti opsi DHCP) pada Management VLAN dan memastikan ketercapaian rute Layer 3 agar tunnel CAPWAP terbentuk",
      "Port konsol itu untuk manajemen lokal",
      "Service VLAN dibutuhkan agar data pengguna diteruskan",
      "BSSID adalah MAC AP"
    ],
    "answer": 0,
    "explanation": "Fit AP harus tahu alamat WAC (lewat DHCP option / DNS) dan punya rute L3 ke WAC supaya tunnel CAPWAP terbentuk dan Fit AP bisa registrasi. SSID baru dipancarkan setelah AP dapat konfigurasi VAP dari WAC."
  },
  {
    "category": "WLAN (WAC/Fit AP)",
    "q": "Tiga Fit AP (AP1, AP2, AP3) diatur VAP dengan SSID sama \"Corp-Net\" agar laptop tetap terhubung saat berpindah ruangan. Konsep jaringan WLAN yang diterapkan WAC?",
    "options": [
      "Membentuk Extended Service Set (ESS) di mana beberapa BSS dengan BSSID berbeda berbagi ESSID yang sama",
      "BSSID harus unik per AP",
      "VAP adalah SSID virtual dalam satu AP",
      "Fat AP berdiri sendiri (tanpa kontrol terpusat) dan roaming buruk"
    ],
    "answer": 0,
    "explanation": "Setiap AP punya BSSID sendiri (satu BSS), banyak BSS dengan ESSID sama membentuk ESS sehingga roaming mulus. Bukan satu BSS tunggal dan bukan mode Fat AP."
  }
]
