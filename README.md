# Astro Space 1.1.1

Eksplorasi Tata Surya, bintang, dan galaksi melalui visualisasi 3D atau kamera AR. Seluruh gambar, ikon, dan pustaka render tersedia di proyek.

## Menjalankan proyek

Ekstrak ZIP, buka terminal di folder yang berisi index.html, lalu jalankan perintah berikut dengan Python 3.

```sh
python -m http.server 8000
```

Buka **http://localhost:8000**. Versi proyek memakai modul JavaScript dan perlu dilayani lewat HTTP. Untuk membuka hasil langsung dari pengelola file, gunakan HTML mandiri. Jalankan perintah berikut untuk membuatnya kembali setelah mengedit proyek.

```sh
python build_html.py
```

Hasilnya ada di `dist/Astro-Space-v1.1.1.html`. Visualisasi 3D dapat berjalan secara offline. Untuk kamera AR di ponsel, buka dari alamat HTTPS pada browser dengan izin kamera dan sensor yang tersedia.

## Melihat detail

Pilih **Katalog**, lalu pilih Bumi, Bulan, atau planet. Seret globe untuk melihat sisi lain. Tombol perbesar dan gestur cubit mengatur jarak pandang. Di ponsel, ketuk judul kartu objek untuk membuka data dan tombol **Dekati**. Gunakan **Kembali** untuk meninggalkan objek.

## Bagian yang dapat diedit

| Lokasi | Isi |
| --- | --- |
| `index.html`, `src/styles.css` | Antarmuka, tema, serta ikon |
| `src/app.js` | Katalog, interaksi, kamera, AR, pemilihan objek, dan animasi |
| `src/surfaces.js` | Shader siang dan malam, awan, pantulan laut, atmosfer, fotosfer, korona, dan cincin |
| `src/solar-system.js` | Globe, kemiringan sumbu, Bulan, orbit, sabuk asteroid, dan pergantian resolusi |
| `src/labels.js` | Proyeksi label pada setiap frame render dan penyaringan label yang bertumpuk |
| `src/deep-sky.js` | Bintang, partikel galaksi, latar langit, serta pratinjau Bumi dan Bulan |
| `assets/textures/` | Peta globe dan lapisan visual. Berkas dengan akhiran `_small` dipakai pada tampilan jauh |
| `vendor/`, `licenses/` | Three.js dan lisensi perangkat lunak serta ikon |

Peta Bumi menggunakan resolusi 2048 × 1024. Berkas `earth_layers.webp` menyimpan awan pada kanal merah, cahaya kota pada kanal hijau, dan masker lautan pada kanal biru. Peta planet lain berukuran 512–1024 piksel pada sisi panjang untuk tampilan dekat. Tekstur cincin Saturnus dibaca dari tepi dalam ke luar.

Untuk mengubah pola granulasi, kelompok bintik Matahari, atau struktur lengan galaksi, edit `tools/bake_procedural.py`. Generator opsional ini memerlukan NumPy, SciPy, dan Pillow. Jalankan `python tools/bake_procedural.py` untuk membangun ulang tekstur tersebut, lalu `python build_html.py` untuk memperbarui HTML mandiri.

## Sumber dan interpretasi

Peta planet, Bulan, cincin Saturnus, awan, cahaya malam, dan latar langit diadaptasi dari **Solar System Scope**, © Solar System Scope, melalui lisensi **CC BY 4.0**. Perubahan mencakup kompresi WebP, penyesuaian warna, penggabungan kanal, dan pembuatan versi resolusi rendah. Peta Bumi memadukan data geografis dan citra NASA Blue Marble. Beberapa bagian peta planet sumber dilengkapi menggunakan rekonstruksi.

- [Solar System Scope — Solar Textures](https://www.solarsystemscope.com/textures/)
- [Creative Commons Attribution 4.0](https://creativecommons.org/licenses/by/4.0/)
- [NASA — Blue Marble](https://science.nasa.gov/earth/earth-observatory/blue-marble-next-generation/)
- [University of Oxford — Warna Uranus dan Neptunus](https://www.ox.ac.uk/news/2024-01-05-new-images-reveal-what-neptune-and-uranus-really-look-0)
- [NASA — Matahari](https://science.nasa.gov/sun/facts/)
- [NASA — Bulan](https://science.nasa.gov/moon/facts/)

Warna Uranus dan Neptunus disetel mendekati tampilan biru kehijauan dalam penelitian Oxford. Fotosfer dan bintik Matahari, korona, asteroid, serta struktur galaksi merupakan ilustrasi prosedural. Waktu, posisi, ukuran objek, dan jarak orbit disederhanakan untuk kemudahan eksplorasi. Pola awan serta lampu kota merupakan komposit tetap. Lapisan awan berputar perlahan saat animasi berjalan.
