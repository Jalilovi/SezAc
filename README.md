# SezAc · Sezar Academia

Gürcistan’daki öğrenciler için Azerbaycanca ve Gürcüce eğitim platformu. 44 ders, 44 konu testi, 12 tekrar testi, 132 özgün soru, 102 örnekli sözlük maddesi ve 60 üniversiteden 680 program bulunur. Dersler, test, sözlük ve katalog ziyaretçilere açıktır. Google ile oturum açanlar test sonuçlarını ve programları kendi hesaplarına kaydeder.

## Yerel önizleme

Node.js 22 veya üzeri ile proje klasöründe çalıştırın. Paket kurulumu gerekmez.

```sh
npm run dev
npm test
```

Tarayıcıda [127.0.0.1:4173](http://127.0.0.1:4173/) adresini açın. Sunucu yalnızca yerel arayüzü dinler. Uygulama **HTML, CSS ve JavaScript**, öğrenci hesabı ise **Supabase Auth ve PostgreSQL** kullanır. Giriş için gereken Supabase istemcisi yalnızca hesap ayarları girildiğinde yüklenir.

## Google girişini etkinleştirme

1. [Supabase Dashboard](https://supabase.com/dashboard) üzerinden bir proje açın. **SQL Editor → New query** bölümünde [001_student_data.sql](supabase/001_student_data.sql) dosyasını çalıştırın. Sorgu, sadece oturum sahibine kendi test sonuçlarını ve kayıtlı programlarını okuma ve yazma hakkı tanıyan satır politikalarını kurar. **Settings → Data API** bölümünde Data API ve `public` şeması açık olmalıdır.
2. Supabase’de **Authentication → URL Configuration** ekranında **Site URL** ve **Redirect URLs** için yerel önizleme adresini `http://127.0.0.1:4173/` olarak girin. Daha sonra onaylanmış site adresini de tam URL olarak ekleyin.
3. [Google Cloud Console](https://console.cloud.google.com/) içinde **Google Auth Platform → Branding** bölümüne `SezAc` adını girin. **Audience → External** seçip test kullanıcısı olarak giriş yapacağınız Google hesabını ekleyin. **Data Access** ekranında `openid`, `userinfo.email` ve `userinfo.profile` kapsamlarını kullanın.
4. **Google Auth Platform → Clients → Create client** ekranında **Web application** türünü seçin. **Authorized redirect URIs** alanına Supabase **Authentication → Sign In / Providers → Google** ekranındaki callback adresini ekleyin. Adresin biçimi `https://<proje-ref>.supabase.co/auth/v1/callback` şeklindedir. Yerel uygulama adresi Supabase yönlendirme listesine, Supabase callback adresi Google yönlendirme listesine girer.
5. **Supabase → Authentication → Sign In / Providers → Google** ekranında Google sağlayıcısını etkinleştirin ve Google **Client ID** ile **Client Secret** değerlerini oraya girin. Google secret yalnızca Supabase paneline girilir.
6. `.env.example` dosyasını `.env` olarak kopyalayın. Supabase’in **Connect** ekranındaki proje URL’sini `SUPABASE_URL` ve tarayıcı anahtarını `SUPABASE_PUBLISHABLE_KEY` olarak girin. `sb_secret_` veya service-role anahtarını kullanmayın. Sunucuyu tekrar başlatın.
7. İki ayrı test hesabıyla giriş, yenilemeden sonra oturumun sürmesi, test sonrası geçmiş, program ekleme ve kaldırma, çıkış ve hesapların birbirinin kayıtlarını görmemesini doğrulayın. Google hesabı ve Supabase projesi bağlanana kadar bu canlı senaryolar beklemededir.

İleride statik barındırma için `public/` klasörünü kullanın. O dağıtımın `config.js` dosyasına yalnızca proje URL’si ve tarayıcıya açık publishable anahtarını enjekte edin. Yerel tek dosya HTML önizlemesi OAuth içermeyen ziyaretçi deneyimini gösterir. Canlı OAuth için HTTP veya HTTPS üzerinden çalışan uygulamayı kullanın.

## Araştırma ve içerik kapsamı

- Ders ve testler, [Gürcistan Eğitim Bakanlığı ders standartları](https://www.mes.gov.ge/content.php?csrt=7386517102952761678&id=13272&lang=geo) ile NAEC 2026 konu programlarından yararlanır. İki dilli **İmtahan proqramı** sayfası, sağlanan konu indeksinden 14 başlık ve 235 konu maddesini ilgili resmî NAEC bağlantılarıyla gösterir. Bu dizin derslerin kapsamadığı başlıkları da içerir. Tematik ve tekrar testleri aynı soru bankasını kullanır.
- [Gürcistan-Amerika Üniversitesi program kataloğu](https://www.gau.edu.ge/en/about/catalogue), [IBSU okul listesi](https://ibsu.edu.ge/en/about/government/administration/schools/), [IBSU program kataloğu](https://ibsu.edu.ge/new/Catalog.html) ve [Tbilisi Devlet Tıp Üniversitesi program sayfası](https://tsmu.edu/ts/content.php?aid=135&bid=92&cid=327&did=0&eid=0&id=7&lang=en) 16 yeni akademik birimin ve program bağlantılarının dayanağıdır. GAU’nun dört lisansüstü kaydı kurumsal katalog kapsamındadır.
- Gürcistan’da konuya göre eğitim içeriği için [Gürcüce Khan Academy](https://ka.khanacademy.org/), [Teleskola](https://mes.gov.ge/content.php?csrt=16502267764547343675&id=10249&lang=eng) ve Gürcistan Eğitim Bakanlığının [iSkola ve diğer dijital kaynaklar değerlendirmesi](https://mes.gov.ge/uploads/files/2342.pdf#page=32) incelendi. Uluslararası [Khan Academy matematik kataloğu](https://www.khanacademy.org/math), konu grupları ve dersten uygulamaya geçişe örnek oldu.
- Sözlükte iki dilde örnek cümleleri kelimeyle birlikte sunmak için [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/assignment) incelendi. Katalog aramasında [UCAS Explore](https://www.ucas.com/explore/search) örneğindeki program ve kurum üzerinden göz atma modeli değerlendirildi.
- Üniversite kataloğunda EQE yetki sicili, NAEC’nin 2026 Ağustos ana kabul ve Ekim ek yerleştirme rehberleri ile üniversite sayfaları kullanıldı. [Kapsam, sayımlar ve kurum bazında eksikler](CATALOG.md).
- Kimlik doğrulama ve hesap erişimi için [Supabase Google OAuth](https://supabase.com/docs/guides/auth/social-sign-in/auth-google) ve [PostgreSQL satır düzeyi güvenlik](https://supabase.com/docs/guides/database/postgres/row-level-security) belgeleri kullanıldı.

## Katalog kullanımı ve ürün sınırı

- Üniversite, fakülte ve program aramasında farklı alanlardan birden fazla kelime kullanılabilir (ör. `Batumi maliyyə` veya `1140135 maliyyə`). Üniversite/fakülte filtresi değişince artık geçerli olmayan alt filtreler kaldırılır.
- Program kartından veya ayrıntı sayfasından en çok üç kayıt seçilip aynı ekranda şehir, derece, öğretim dili, 2026 ana kabul ücret/kontenjan bilgisi, kaynaklar, doğrulanmış ECTS/süre ve zorunlu veya seçmeli sınavlar karşılaştırılabilir. Seçim yalnızca açık sayfa oturumunda tutulur; Google hesabına ait kayıtlardan ve Supabase verilerinden bağımsızdır. Kaynaksız alanlar “Təsdiqlənməyib” / “არ არის დადასტურებული” olarak görünür; sıfır veya ücretsiz olduğu varsayılmaz.
- SezAc ders, konu çalışması, sözlük ve üniversite kataloğu ürünüdür; resmî deneme/imtihan akışları IPS'dedir. Mevcut `#/lessons/<id>` bağlantıları korunur. Core Continuity 1.1.0 alıcısı, tel sürümü 1 ve doğrulanmış `math.fractions → fractions` eşlemesini korur; kanonik `https://sezac.sezarlabs.com/public/` ve eski `https://jalilovi.github.io/SezAc/public/` girişlerini kabul eder. Geçersiz, tekrarlı veya yabancı parametrelerle gelinen URL tercih değiştirmez; yalnız Continuity işaretleri temizlenir. Desteklenen geçici AZ/KA giriş dili kayıtlı tercihi değiştirmez. İleride yeni doğrulanmış konu eşlemeleri Core ve tüketici ürünlerle birlikte sürümlenmelidir; bu alıcı değişikliği yeni konu eşlemesi uydurmaz.

## Öğrenme yolu ve ilerleme

Ana sayfanın “Öyrənməyə başla” çağrısı artık `#/path` öğrenme yoluna götürür. Mevcut 44 ders kendi konu ve fənn kimlikleriyle gruplanır. Son doğrudan konu pratiği, yalnız geçerli puan ve güncel soru toplamıyla “nəticə yoxdur”, “təkrar et” ya da “bütün cavablar doğru” olarak gösterilir. İlk öneri son eksik cevaplı konuyu tekrar etmek; yoksa henüz sonucu bulunmayan bir sonraki konuyu çalışmaktır. Bu, [Khan Academy’nin konu/ünite bazlı çalışma yaklaşımından](https://support.khanacademy.org/hc/en-us/articles/115002552631-What-are-Course-and-Unit-Mastery) esinlenen özgün SezAc uygulamasıdır; gerçek ustalık tahmini veya Khan Academy içeriği değildir.

- Genel tekrar testlerinin toplam puanı tek konuya yazılmaz. Önceki yüksek puan daha yeni düşük puanı gizlemez. Soru sayısı değişmiş veya geçersiz sonuçlar ilerleme hesabından çıkarılır.
- Girişli kullanıcılar mevcut hesabın erişilebilir sonuçları ve bu oturumun tamamlanan pratiklerini; misafirler yalnız açık sayfa oturumunu görür. Tamamlanmış misafir sonuçları Google hesabına taşınmaz; oturum değişiminde önceki kimliğin yerel kanıtı silinir. Yeni veri tabanı tablosu, kullanıcı izleme veya yerel kalıcı kişisel kayıt eklenmedi.
- Eski ders, sözlük, konu pratiği, katalog ve Core Continuity bağlantıları korunur; resmî sınav/deneme kaynağı IPS'dir.

## Yanlış cevapları hedefleyen tekrar

Tam bir konu veya genel tekrar sonucundan sonra, yalnız yanlış cevaplanan soruları yeniden çözme seçeneği gösterilir. Cevap kontrol edilene kadar çözüm görünmez; kontrolün ardından doğru seçenek ve mevcut iki dilli açıklama gösterilir. Tekrar sonucu yalnız açık sayfada görülür, asıl test puanını ve öğrenme yolu kanıtını değiştirmez, veritabanına yeni kayıt göndermez. Hesap sonucu kaydedilirken veya kaydetme hatası açıkken tam testi yenileme kilitlidir; böylece başarısız kaydı tekrar deneme hakkı korunur.

## Görsel varlıklar

Marka çizimi [logo.svg](public/assets/logo.svg), küçük simge [favicon.svg](public/assets/favicon.svg) ve ana sayfa illüstrasyonu [caesar.webp](public/assets/caesar.webp) depodadır. Logo ve favicon özgün çizgilerdir. Ana sayfa WebP görseli yerleşik ImageGen aracıyla şu istemden üretildi:

> Use case: stylized-concept. Hero image for a Georgian–Azerbaijani student learning platform. A recognizable Julius Caesar Roman marble bust, head and shoulder torso in three-quarter profile facing left, ivory stone with warm peach light on the upper edge, photographed like a high-end editorial museum exhibit with a dramatic matte pine-green setting (#123129 to #122e27). A very subtle large thin muted olive geometric orbital circle behind the bust, quiet shadows, clean and contemporary, no plinth, chest cropped by bottom edge. Place sculpture in the central to right portion, ample dark pine green on left edge for a seamless fade into website. No text, symbols, watermarks or lettering. Tallish 4:5 crop, designed to be cropped to the right half of a wide website banner.
