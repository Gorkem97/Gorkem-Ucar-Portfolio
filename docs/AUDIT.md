# Portfolyo Denetimi — Aralık 2026

Kaynaklar: tüm `src/` kodu, CV (PDF), `npm run build` ve Playwright testi (masaüstü 1440×900 + iPhone 13), dış linkler.
Sandbox proxy'si gorkem97.github.io, itch.io, epale.ec.europa.eu ve Unsplash'i engelledi; bu linkler **canlı olarak doğrulanamadı**.

## Tek cümlelik özet
Kod temiz derleniyor ve hatasız çalışıyor. Asıl sorun **içerik**: Site CV'deki en güçlü işi (CookLab) hiç göstermiyor. Onun yerine CV'de olmayan bir "AI-Augmented WW2 Game" öne çıkıyor. Kartlarda stok fotoğraflar var, iletişim formu sahte, açılışta ~78 MB video iniyor ve birçok tarih CV ile çelişiyor. Bir stüdyo recruiter'ı 30 saniyede "şablon site" izlenimiyle çıkar.

---

## P0 — Utandırıcı / bozuk

| # | Sorun | Nerede | Çözüm |
|---|---|---|---|
| 1 | **İletişim formu hiçbir şey göndermiyor.** Ağ isteği yok, sadece "Message Sent" gösteriyor. Mesaj kayboluyor. | `ContactSection.tsx:31-35` | Formspree/Web3Forms ekle ya da formu kaldırıp mailto + LinkedIn bırak |
| 2 | **Açılışta ~78 MB indiriliyor** (8 video `preload="auto"`, poster yok; scroll sonrası ~96 MB). Mobilde felaket. | `SequentialVideoPlayer.tsx:~111` | `preload="none"` + poster + IntersectionObserver ile oynat; klipleri ≤2 MB'a sıkıştır (H.264/WebM, 720p, sessiz) |
| 3 | **CookLab yok.** CV'nin 1 numaralı projesi sitede geçmiyor. Yerine CV'de olmayan "WW2 Game" "Current Project" olarak duruyor. | `portfolioData.ts:175-211` | CookLab'ı manşet proje yap (2D↔3D, snapping, DXF/GLB export, katmanlı mimari) |
| 4 | **Proje görselleri Unsplash stok fotoğrafı.** `screenshots` dizisi hiç render edilmiyor. | `portfolioData.ts` | Gerçek ekran görüntüsü/GIF kullan; video karelerinden poster çıkar |
| 5 | **CV ile çelişen bilgiler:** İtalyanca A1 (CV: A2) · İngilizce "C2 / Certified (TAA)" (CV: C1) · Game Academy 2022–23 (CV: Nis 2021–Nis 2022) · Lise 2018–22 (CV: 2019–23) · VR 2023–24 (CV: Eki 2025–Mar 2026) · "C / C++" (CV'de C++ yok) · "4 Shipped Projects" (biri geliştirme aşamasında) · her sertifikada "✔ Verified Credential" | `portfolioData.ts:15-17, 385-387` vb. | Tek doğruluk kaynağı CV olsun. Kanıtlanamayan iddiaları sil |
| 6 | **Modaller Escape ile kapanmıyor.** `role="dialog"`, focus trap ve scroll kilidi yok. Proje kartları `<div>` olduğu için klavyeyle açılamıyor. | `ProjectModal.tsx`, `CVModal.tsx`, `ProjectsSection.tsx` | Dialog erişilebilirliği ekle, kartları `<button>`/`<a>` yap |
| 7 | **Kart rengi/etiketi dizin sırasına bağlı.** Filtre uygulanınca VR kartı "Current Project • AI Dev" oluyor. | `ProjectsSection.tsx:32-38` | Temayı proje verisine taşı |
| 8 | **Kırık/yanlış linkler:** Kod ve README `Gorkem-Ucar---Portfolio` diyor, gerçek repo `Gorkem-Ucar-Portfolio`. `JustWeety/Gozde-Durmus-Vr-Project` anonim erişimde açılmıyor (muhtemelen private → ziyaretçiye 404). | `README.md:13,19`, `portfolioData.ts` | URL'leri düzelt; private repo linkini EPALE sayfası / video ile değiştir |
| 9 | **İndirilebilir CV yok.** Resume butonu HTML modal açıyor, "Save as PDF" sadece `window.print()`. Modal başlığı "Europass" ve içindeki tarihler yanlış. | `CVModal.tsx` | `public/Gorkem_Ucar_CV.pdf` koy, buton doğrudan indirsin |

## P1 — Önemli

- **Hero mesajı zayıf.** "Hey There, I'm Görkem" bilgi taşımıyor. Değer önerisi sağda küçük gri metinde kalıyor (kontrast ~3.6:1, AA'yı geçmiyor). Ana CTA yok. Mobilde portre ~1000 px yer kaplıyor, isim ancak ilk ekranın en altında görünüyor. Önerilen başlık: *"Unity & C# developer — building a 3D kitchen planner for a real client."* Altına "Open to internships / part-time · Turin" ve iki buton: **View projects** / **Download CV**.
- **Ajans şablonu dili.** "Services / What do I bring?" ve "Let's make something amazing" bir öğrenciye uymuyor. "Testimonials" başlığının altında ödüller var. 7 bölüm aynı "Unity/C# since 2021" cümlesini tekrarlıyor.
- **AI anlatımı abartılı ve tutarsız.** "forefront of AI-shaped development" deniyor, başka bir yerde "light practical exploration". CV'deki çerçeve daha güçlü: *AI ajanları araç; mimari, review ve entegrasyon bende.*
- **Eksik içerik:** LinkedIn, InnerBleed, Saving the Password, Concept Co-op Platformer, AIESEC, GençBizz (co-founder), ders notları (ADS 30/30), "Expected 2027".
- **Yanlış içerik:** "Unity & C# Game Development" timeline'da iş deneyimi gibi gösteriliyor. Skills listesinde Logic Pro/Pixel Studio/Audacity var ama Docker, NUnit, UI Toolkit, Input System, Rider, Command/Strategy yok.
- **Navbar:** `skills` bölümü takip edilmiyor, TECH STACK hiç aktif olmuyor (`Navbar.tsx:23`). "( SERVICES )" pill'i CTA gibi görünüyor. Telefon numarası herkese açık duruyor; kaldırılması önerilir.
- **Hero e-posta linki** `preventDefault` ile mail açmıyor, sadece kopyalıyor (`Hero.tsx:16-21`).
- **SEO/paylaşım:** og:/twitter: etiketleri, favicon ve canonical yok. LinkedIn/WhatsApp'ta paylaşınca önizleme boş görünür.
- **Erişilebilirlik:** 9–11 px metinler, 40 px'ten küçük 34–40 dokunma hedefi, logo ve menü butonunda `outline:none`, form `label`'larında `htmlFor` eksik.
- **Template kalıntıları:** `package.json` adı `react-example`. Kullanılmayan bağımlılıklar: `@google/genai`, `express`, `dotenv`, `tsx`, `esbuild`, `autoprefixer`. `vite` iki kez listelenmiş. Ayrıca `.env.example` (Gemini anahtarı), `metadata.json`, `vite.config.ts`'te bozuk karakterli AI Studio yorumu ve var olmayan `profile.svg`'ye yapılan fallback.
- `profile.jpg` 2.5 MB → WebP ~80 KB yeterli.

## P2 — Cila
- Google Fonts: 4 aile ve ~14 ağırlık yükleniyor, render'ı blokluyor. Sacramento kullanılmıyor.
- Ölü kod: `FocusArea`, `'algorithms'` kategorisi, kullanılmayan `isOpen` prop'u, `Download` import'u. `AnimatePresence` exit animasyonu hiç çalışmıyor.
- Modalde medya üstten kırpılıyor, kapatma butonu "1/2" rozetinin üstüne biniyor.
- `deploy.yml`: `tsc --noEmit` adımı ekle, `npm ci || npm install` yerine sadece `npm ci` kullan.
- Scroll handler yerine IntersectionObserver kullan. `robots.txt` ekle. `.m4v` → `.mp4`.

## Dış varlıklar (GitHub / itch / Play)
- **GitHub:** `Gorkem97/Gorkem97` profil README'si yok (ya da gizli). Pinlenmiş, açıklamalı repo seti öner: CookLab (izin varsa demo/özet repo), InnerBleed, jam oyunları, portfolio.
- **GreenKids reposu:** README tek satır ("An educational and fun experience for children:)"), son commit Şub 2022. `Logs/` ve `UserSettings/` commit'lenmiş, Unity `.gitignore` yok. 47 C# dosyası var ama hiçbir açıklama yok. Recruiter linke tıklarsa olumsuz izlenim edinir → README'yi GIF, rol, özellikler ve Play/itch linkleriyle yeniden yaz, Unity .gitignore ekle.
- **itch.io:** Arama sonuçlarındaki snippet'e göre profilde oyun listelenmiyor (doğrulanamadı). Boşsa link zarar verir. Jam oyunlarını WebGL olarak yükle.
- **Google Play — myGreenMate:** Web aramasında listing bulunamadı. Hâlâ yayındaysa direkt linki koy, yayından kalktıysa "Published (2022, now delisted)" gibi dürüst bir ifade kullan.
- **EPALE (Erasmus+ VR):** Sandbox'tan erişilemedi. Linki kontrol et; rolünü ("environment design") net yaz.

## Ne iyi
- Build temiz: 0 TS hatası, 0 uyarı. JS 123 KB gzip. Konsol hatası ve yatay taşma yok. Tek h1, `lang="en"`.
- Works bölümündeki gerçek oynanış videoları sitenin en güçlü kısmı. Sadece hafiflemeleri gerekiyor.
- Görsel dil (krem + petrol mavisi) tutarlı ve sıcak. Kart başlıklarındaki 4 doygun renk ise fazla.

## Önerilen sıra
1. İçerik: veriyi CV'ye hizala, CookLab'ı ekle, stok görselleri ve sahte iddiaları kaldır, PDF CV koy.
2. Performans: video sıkıştırma, lazy load, poster, profil fotoğrafı.
3. Hero + bilgi mimarisi: Services/Testimonials yerine Highlights, About, Awards.
4. Erişilebilirlik ve modaller, iletişim formu, SEO/OG.
5. Template temizliği, CI.
6. Site dışı: GitHub profil README'si, GreenKids README, itch sayfaları, LinkedIn linki.
