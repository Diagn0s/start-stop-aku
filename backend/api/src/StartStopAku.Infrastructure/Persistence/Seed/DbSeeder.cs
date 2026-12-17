using StartStopAku.Domain.Entities;

namespace StartStopAku.Infrastructure.Persistence.Seed;

public static class DbSeeder
{
    public static async Task SeedAsync(AppDbContext db)
    {
        if (!db.AdminUsers.Any())
        {
            db.AdminUsers.Add(new AdminUser
            {
                Email = "admin@startstopaku.com",
                PasswordHash = BCrypt.Net.BCrypt.HashPassword("StartStop2026!"),
                FullName = "Site Yöneticisi",
                CreatedAt = DateTime.UtcNow,
            });
        }

        if (!db.ProductCategories.Any())
        {
            var otomobil = new ProductCategory
            {
                Name = "Otomobil Aküleri",
                Slug = "otomobil-akuleri",
                Description = "Her marka ve model araç için standart sulu aküler, bakım gerektirmeyen uzun ömürlü çözümler.",
                Icon = "Car",
                Gradient = "from-blue-500 to-cyan-400",
                SortOrder = 0,
                Features = new List<ProductCategoryFeature>
                {
                    new() { Text = "Uzun Ömür", SortOrder = 0 },
                    new() { Text = "Yüksek Marş Basma", SortOrder = 1 },
                    new() { Text = "Bakımsız Tip", SortOrder = 2 },
                },
            };
            var startStop = new ProductCategory
            {
                Name = "Start-Stop Aküler",
                Slug = "start-stop-akuler",
                Description = "Yeni nesil start-stop özellikli araçlar için özel olarak üretilmiş AGM ve EFB teknolojili aküler.",
                Icon = "Battery",
                Gradient = "from-brand-orange to-amber-500",
                SortOrder = 1,
                Features = new List<ProductCategoryFeature>
                {
                    new() { Text = "AGM/EFB Teknoloji", SortOrder = 0 },
                    new() { Text = "Yakıt Tasarrufu", SortOrder = 1 },
                    new() { Text = "Hızlı Şarj Kabulü", SortOrder = 2 },
                },
            };
            var agirVasita = new ProductCategory
            {
                Name = "Ağır Vasıta Aküleri",
                Slug = "agir-vasita-aku",
                Description = "Kamyon, tır ve otobüsler için zorlu koşullara dayanıklı, yüksek amperli ağır hizmet aküleri.",
                Icon = "Truck",
                Gradient = "from-slate-600 to-slate-700",
                SortOrder = 2,
                Features = new List<ProductCategoryFeature>
                {
                    new() { Text = "Sarsıntıya Dirençli", SortOrder = 0 },
                    new() { Text = "Yüksek Amper", SortOrder = 1 },
                    new() { Text = "Ağır Hizmet", SortOrder = 2 },
                },
            };
            var marin = new ProductCategory
            {
                Name = "Marin Aküleri",
                Slug = "marin-akuleri",
                Description = "Deniz araçları için özel olarak tasarlanmış, sızdırmaz ve korozyona dayanıklı jel ve sulu aküler.",
                Icon = "Anchor",
                Gradient = "from-teal-500 to-emerald-400",
                SortOrder = 3,
                Features = new List<ProductCategoryFeature>
                {
                    new() { Text = "Tam Sızdırmazlık", SortOrder = 0 },
                    new() { Text = "Derin Deşarj", SortOrder = 1 },
                    new() { Text = "Jel Teknoloji", SortOrder = 2 },
                },
            };

            otomobil.Products = new List<Product>
            {
                MakeProduct("Mutlu Akü SFB 60Ah", "Mutlu", "12V 60Ah", "540A", "mutlu-sfb-60ah", true, 0),
                MakeProduct("Varta Blue Dynamic 60Ah", "Varta", "12V 60Ah", "540A", "varta-blue-60ah", true, 1),
                MakeProduct("İnci Akü Formul A 72Ah", "İnci Akü", "12V 72Ah", "600A", "inci-formul-72ah", false, 2),
                MakeProduct("Bosch S4 60Ah", "Bosch", "12V 60Ah", "540A", "bosch-s4-60ah", false, 3),
                MakeProduct("Mutlu Akü SFB 72Ah", "Mutlu", "12V 72Ah", "640A", "mutlu-sfb-72ah", false, 4),
                MakeProduct("Varta Silver Dynamic 74Ah", "Varta", "12V 74Ah", "680A", "varta-silver-74ah", false, 5),
            };
            startStop.Products = new List<Product>
            {
                MakeProduct("Varta AGM 70Ah Start-Stop", "Varta", "12V 70Ah", "760A", "varta-agm-70ah", true, 0),
                MakeProduct("Mutlu EFB 72Ah Start-Stop", "Mutlu", "12V 72Ah", "680A", "mutlu-efb-72ah", true, 1),
                MakeProduct("İnci Akü AGM 80Ah", "İnci Akü", "12V 80Ah", "800A", "inci-agm-80ah", false, 2),
                MakeProduct("Bosch S5 AGM 70Ah", "Bosch", "12V 70Ah", "760A", "bosch-s5-agm-70ah", false, 3),
            };
            agirVasita.Products = new List<Product>
            {
                MakeProduct("Mutlu SFB 135Ah Ağır Vasıta", "Mutlu", "12V 135Ah", "900A", "mutlu-sfb-135ah", true, 0),
                MakeProduct("Varta ProMotive 180Ah", "Varta", "12V 180Ah", "1000A", "varta-promotive-180ah", false, 1),
                MakeProduct("İnci Akü Supr A 200Ah", "İnci Akü", "12V 200Ah", "1150A", "inci-supr-a-200ah", false, 2),
                MakeProduct("Mutlu SFB 225Ah Ağır Vasıta", "Mutlu", "12V 225Ah", "1150A", "mutlu-sfb-225ah", true, 3),
            };
            marin.Products = new List<Product>
            {
                MakeProduct("Varta Professional Dual Purpose 90Ah", "Varta", "12V 90Ah", "800A", "varta-dual-purpose-90ah", true, 0),
                MakeProduct("Mutlu Marin 105Ah", "Mutlu", "12V 105Ah", "850A", "mutlu-marin-105ah", false, 1),
                MakeProduct("İnci Akü Marin 135Ah", "İnci Akü", "12V 135Ah", "950A", "inci-marin-135ah", false, 2),
                MakeProduct("Varta Professional Deep Cycle AGM 115Ah", "Varta", "12V 115Ah", "800A", "varta-deep-cycle-agm-115ah", true, 3),
            };

            db.ProductCategories.AddRange(otomobil, startStop, agirVasita, marin);
        }

        if (!db.BlogPosts.Any())
        {
            db.BlogPosts.AddRange(
                new BlogPost
                {
                    Title = "Araç Aküsü Bakımı İçin 7 Altın Kural",
                    Slug = "aku-bakimi-7-kural",
                    Excerpt = "Araç aküsünün ömrünü uzatmak ve ani arızaların önüne geçmek için dikkat etmeniz gereken en önemli 7 altın kural.",
                    ContentHtml = """
                        <p class="lead">Aracınızın aküsü, tıpkı insan kalbi gibi tüm elektriksel sisteme can verir. Gerekli bakımların yapılmaması durumunda en olmadık zamanlarda yolda kalmanıza neden olabilir. Peki akünüzün ömrünü uzatmak için nelere dikkat etmelisiniz?</p>
                        <h2>1. Düzenli Temizlik ve Oksitlenme Kontrolü</h2>
                        <p>Akü kutup başlarında zamanla beyaz veya mavimsi bir tortu (oksitlenme) birikebilir. Bu durum, akım geçişini zorlaştırarak marş basma gücünü zayıflatır. Belirli aralıklarla kutup başlarını sıcak su ve karbonat karışımı ile temizleyebilir, ardından özel koruyucu spreyler veya vazelin sürebilirsiniz.</p>
                        <h2>2. Kısa Mesafe Kullanımlarından Kaçının</h2>
                        <p>Araç çalışırken harcanan büyük enerjinin alternatör tarafından tekrar şarj edilebilmesi için aracın bir süre çalışır durumda kalması gerekir. Sürekli kısa mesafe (5-10 dk) sürüşleri, akünün tam şarj olmasını engelleyerek ömrünü hızla tüketir.</p>
                        <blockquote>"Unutmayın, iyi bakılan bir akü standart ömrünün (2-3 yıl) çok daha ötesinde, 4-5 yıla kadar sorunsuz hizmet verebilir."</blockquote>
                        <h2>3. Araç Çalışmıyorken Elektrik Tüketimini Sınırlayın</h2>
                        <p>Motor kapalıyken radyo dinlemek, farları açık unutmak veya klimayı çalıştırmak aküyü doğrudan deşarj eder. Derin deşarj (tamamen bitme) durumu, akü plakalarına kalıcı zararlar verebilir. Aracı stop etmeden önce tüm elektronik donanımları kapatmayı alışkanlık haline getirin.</p>
                        """,
                    Gradient = "from-brand-navy to-brand-navy-light",
                    Tag = "Bakım",
                    PublishedAt = new DateTime(2026, 6, 15, 0, 0, 0, DateTimeKind.Utc),
                },
                new BlogPost
                {
                    Title = "Start-Stop Akü Nedir? Normal Aküden Farkı Ne?",
                    Slug = "start-stop-aku-nedir",
                    Excerpt = "Start-stop teknolojili araçlarda kullanılan AGM ve EFB akülerin farkları ve doğru seçim rehberi.",
                    ContentHtml = "<p>Start-stop teknolojili araçlarda kullanılan AGM ve EFB akülerin farkları ve doğru seçim rehberi.</p>",
                    Gradient = "from-brand-orange to-brand-orange-dark",
                    Tag = "Rehber",
                    PublishedAt = new DateTime(2026, 6, 10, 0, 0, 0, DateTimeKind.Utc),
                },
                new BlogPost
                {
                    Title = "Kışın Araç Aküsü Neden Biter? Korunma Yolları",
                    Slug = "kisin-aku-bakimi",
                    Excerpt = "Soğuk havalarda aküsünün performans kaybetmesinin nedenleri ve alabileceğiniz önlemler.",
                    ContentHtml = "<p>Soğuk havalarda aküsünün performans kaybetmesinin nedenleri ve alabileceğiniz önlemler.</p>",
                    Gradient = "from-slate-700 to-slate-600",
                    Tag = "Bilgi",
                    PublishedAt = new DateTime(2026, 6, 5, 0, 0, 0, DateTimeKind.Utc),
                },
                new BlogPost
                {
                    Title = "Akü Takviyesi Nasıl Yapılır? Adım Adım Rehber",
                    Slug = "aku-takviyesi-nasil-yapilir",
                    Excerpt = "Yolda kaldığınızda başka bir araçtan güvenli bir şekilde akü takviyesi (jump start) nasıl yapılır?",
                    ContentHtml = "<p>Yolda kaldığınızda başka bir araçtan güvenli bir şekilde akü takviyesi (jump start) nasıl yapılır?</p>",
                    Gradient = "from-blue-600 to-cyan-500",
                    Tag = "Nasıl Yapılır?",
                    PublishedAt = new DateTime(2026, 6, 1, 0, 0, 0, DateTimeKind.Utc),
                },
                new BlogPost
                {
                    Title = "Akü Ömrü Kaç Yıldır? Ne Zaman Değiştirilmeli?",
                    Slug = "aku-omru-kac-yildir",
                    Excerpt = "Bir akünün ortalama kullanım ömrü nedir ve değiştirme zamanının geldiğini gösteren işaretler nelerdir?",
                    ContentHtml = "<p>Bir akünün ortalama kullanım ömrü nedir ve değiştirme zamanının geldiğini gösteren işaretler nelerdir?</p>",
                    Gradient = "from-emerald-500 to-teal-400",
                    Tag = "Bilgi",
                    PublishedAt = new DateTime(2026, 5, 28, 0, 0, 0, DateTimeKind.Utc),
                },
                new BlogPost
                {
                    Title = "Ağır Vasıta Akü Seçiminde Dikkat Edilmesi Gerekenler",
                    Slug = "agir-vasita-aku-secimi",
                    Excerpt = "Kamyon ve tırlar için akü seçerken göz önünde bulundurulması gereken sarsıntı direnci ve amper değerleri.",
                    ContentHtml = "<p>Kamyon ve tırlar için akü seçerken göz önünde bulundurulması gereken sarsıntı direnci ve amper değerleri.</p>",
                    Gradient = "from-zinc-500 to-zinc-600",
                    Tag = "Ticari",
                    PublishedAt = new DateTime(2026, 5, 20, 0, 0, 0, DateTimeKind.Utc),
                }
            );
        }

        if (!db.Faqs.Any())
        {
            db.Faqs.AddRange(
                new Faq { Question = "Araç aküsü ömrünü nasıl uzatabilirim?", Answer = "Aracınızı düzenli kullanın, kısa mesafe sürüşlerden kaçının, klima ve farları motor kapalıyken uzun süre kullanmayın. Akü kutup başlarını temiz tutun ve yılda en az bir kez akü testi yaptırın.", SortOrder = 0 },
                new Faq { Question = "Araç tipime hangi akü uygun?", Answer = "Aracınızın kullanım kılavuzunda belirtilen amper ve voltaj değerlerine uygun akü seçmelisiniz. Start-Stop özellikli araçlarda AGM veya EFB akü kullanımı zorunludur. Bize ulaşarak aracınıza en uygun aküyü öğrenebilirsiniz.", SortOrder = 1 },
                new Faq { Question = "Araç aküsü değişiminde nelere dikkat etmeliyim?", Answer = "Akü değişimi sırasında önce negatif kutup, sonra pozitif kutup sökülmelidir. Yeni akü takılırken ise önce pozitif, sonra negatif kutup bağlanmalıdır. Profesyonel bir ekip tarafından değiştirilmesini tavsiye ederiz.", SortOrder = 2 },
                new Faq { Question = "Seyrek araç kullanıcıları için hangi akü seçenekleri önerilir?", Answer = "Seyrek araç kullanıyorsanız, derin deşarj dayanımı yüksek aküleri tercih etmelisiniz. Ayrıca akü şarj cihazı kullanarak aküyü belirli aralıklarla şarj etmeniz faydalı olacaktır.", SortOrder = 3 }
            );
        }

        if (!db.Brands.Any())
        {
            db.Brands.AddRange(
                new Brand { Name = "Mutlu Akü", Slug = "mutlu-aku", Description = "Türkiye'nin en köklü ve güvenilir akü markası. Üstün performans ve uzun ömür.", Tag = "Yerli Üretim", Gradient = "from-red-500 to-red-600", ShowInMarquee = true, ShowOnBrandsPage = true, SortOrder = 0 },
                new Brand { Name = "Varta", Slug = "varta", Description = "Alman mühendisliği, yenilikçi teknoloji ve dünya çapında kanıtlanmış kalite.", Tag = "Premium", Gradient = "from-blue-600 to-blue-700", ShowInMarquee = true, ShowOnBrandsPage = true, SortOrder = 1 },
                new Brand { Name = "İnci Akü", Slug = "inci-aku", Description = "Uzun ömürlü, dayanıklı ve zorlu iklim koşullarına uygun yüksek performans.", Tag = "Popüler", Gradient = "from-yellow-500 to-yellow-600", ShowInMarquee = true, ShowOnBrandsPage = true, SortOrder = 2 },
                new Brand { Name = "Bosch", Slug = "bosch", Description = "Güvenilir marş gücü ve tüm araç tipleri için kusursuz enerji kaynağı.", Tag = "Premium", Gradient = "from-slate-700 to-slate-800", ShowInMarquee = true, ShowOnBrandsPage = true, SortOrder = 3 },
                new Brand { Name = "Yiğit Akü", Slug = "yigit-aku", Description = "Yenilikçi AR-GE çalışmalarıyla geliştirilmiş, bütçe dostu kaliteli aküler.", Tag = "Ekonomik", Gradient = "from-orange-500 to-orange-600", ShowInMarquee = false, ShowOnBrandsPage = true, SortOrder = 4 },
                new Brand { Name = "Çelik Akü", Slug = "celik-aku", Description = "Zorlu koşullara karşı ekstra dayanıklı tasarım ve yüksek standartlar.", Tag = "Dayanıklı", Gradient = "from-zinc-500 to-zinc-600", ShowInMarquee = false, ShowOnBrandsPage = true, SortOrder = 5 },
                new Brand { Name = "Yuasa", Slug = "yuasa", Description = "", Tag = "", Gradient = "from-gray-500 to-gray-600", ShowInMarquee = true, ShowOnBrandsPage = false, SortOrder = 6 },
                new Brand { Name = "Exide", Slug = "exide", Description = "", Tag = "", Gradient = "from-gray-500 to-gray-600", ShowInMarquee = true, ShowOnBrandsPage = false, SortOrder = 7 },
                new Brand { Name = "Hugel", Slug = "hugel", Description = "", Tag = "", Gradient = "from-gray-500 to-gray-600", ShowInMarquee = true, ShowOnBrandsPage = false, SortOrder = 8 },
                new Brand { Name = "Topla", Slug = "topla", Description = "", Tag = "", Gradient = "from-gray-500 to-gray-600", ShowInMarquee = true, ShowOnBrandsPage = false, SortOrder = 9 },
                new Brand { Name = "Akuma", Slug = "akuma", Description = "", Tag = "", Gradient = "from-gray-500 to-gray-600", ShowInMarquee = true, ShowOnBrandsPage = false, SortOrder = 10 },
                new Brand { Name = "Banner", Slug = "banner", Description = "", Tag = "", Gradient = "from-gray-500 to-gray-600", ShowInMarquee = true, ShowOnBrandsPage = false, SortOrder = 11 }
            );
        }

        if (!db.Services.Any())
        {
            db.Services.AddRange(
                new Service { Section = ServiceSection.Home, Icon = "ShoppingCart", Title = "Araç Aküsü Satışı", Description = "Farklı marka ve modellerdeki araçlar için uygun akü seçeneklerini sunuyoruz. Öncelikli amacımız aracınızın ihtiyacı olan aküyü, UYGUN FİYAT ile size sunmaktır", Gradient = "from-blue-500 to-cyan-400", SortOrder = 0 },
                new Service { Section = ServiceSection.Home, Icon = "Settings", Title = "Akü Montajı ve Değişimi", Description = "Uzman ekibimiz aracınıza en uygun aküyü belirleyip, profesyonel montaj hizmeti sunar. Eski akünüzü de geri dönüşüme kazandırıyoruz.", Gradient = "from-brand-orange to-amber-400", SortOrder = 1 },
                new Service { Section = ServiceSection.Home, Icon = "HeartPulse", Title = "Araç Aküsü Bakımı", Description = "Akünüzün ömrünü uzatmak için düzenli bakım ve test hizmeti sunuyoruz. Akü sağlığınızı kontrol edip, erken müdahale ile sizi yolda bırakmıyoruz.", Gradient = "from-emerald-500 to-teal-400", SortOrder = 2 },
                new Service { Section = ServiceSection.Home, Icon = "MessageCircle", Title = "Uzman Danışmanlık", Description = "Aracınız için en uygun akü tipini, amperi ve markayı seçmenizde size rehberlik ediyoruz. Bütçenize ve kullanım alışkanlıklarınıza göre önerilerde bulunuyoruz.", Gradient = "from-violet-500 to-purple-400", SortOrder = 3 },
                new Service { Section = ServiceSection.ServicesPage, Icon = "Zap", Title = "7/24 Akü Takviye", Description = "Yolda kaldığınız her an, bir telefonla yanınızdayız. Uzman ekibimiz bulunduğunuz konuma en kısa sürede ulaşarak akü takviyesi (jump start) işlemini güvenle gerçekleştirir.", Gradient = "from-brand-orange to-amber-500", SortOrder = 0 },
                new Service { Section = ServiceSection.ServicesPage, Icon = "Wrench", Title = "Yerinde Akü Montajı", Description = "Aracınızın aküsü tamamen bittiğinde veya ömrünü tamamladığında, yeni akünüzü adresinize getirip profesyonel ekipmanlarla aracınıza zarar vermeden montajını yapıyoruz.", Gradient = "from-blue-500 to-cyan-500", SortOrder = 1 },
                new Service { Section = ServiceSection.ServicesPage, Icon = "ShieldCheck", Title = "Garantili Ürün ve Servis", Description = "Tüm ürünlerimiz TSE belgeli olup, 2 yıl resmi garanti kapsamındadır. Montaj ve takviye işlemlerimiz de tamamen profesyonel güvence altındadır.", Gradient = "from-emerald-500 to-teal-400", SortOrder = 2 },
                new Service { Section = ServiceSection.ServicesPage, Icon = "Truck", Title = "Ağır Vasıta Yol Yardım", Description = "Sadece binek araçlar değil, ticari filolar, kamyon ve tırlar için de 7/24 ağır vasıta akü takviye ve değişim hizmeti sunuyoruz.", Gradient = "from-slate-600 to-slate-700", SortOrder = 3 }
            );
        }

        if (!db.HeroSlides.Any())
        {
            db.HeroSlides.AddRange(
                new HeroSlide
                {
                    Title = "7/24 Acil Akü\nYardım Servisi",
                    Subtitle = "AKÜ MARKET, AKÜ SATIŞI, AKÜ DESTEK HİZMETİ",
                    Description = "Yolda kaldığınızda endişelenmeyin. Profesyonel mobil ekibimizle İstanbul'un her noktasına 30 dakikada ulaşıp akü değişimi yapıyoruz.",
                    Gradient = "from-brand-navy via-brand-navy/90 to-brand-navy/80",
                    ImageUrl = "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?q=80&w=2000&auto=format&fit=crop",
                    SortOrder = 0,
                },
                new HeroSlide
                {
                    Title = "Start-Stop Akü\nUzman Değişimi",
                    Subtitle = "YENİ NESİL ARAÇLAR İÇİN PROFESYONEL ÇÖZÜM",
                    Description = "Yeni nesil Start-Stop özellikli araçlarınız için AGM ve EFB teknolojili yüksek performanslı aküler. Üstelik ücretsiz kodlama hizmetiyle.",
                    Gradient = "from-brand-navy via-brand-navy/90 to-brand-navy/80",
                    ImageUrl = "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?q=80&w=2000&auto=format&fit=crop",
                    SortOrder = 1,
                },
                new HeroSlide
                {
                    Title = "Ağır Vasıta\nYüksek Performans",
                    Subtitle = "TIR, KAMYON, OTOBÜS VE İŞ MAKİNELERİ İÇİN",
                    Description = "Ağır hizmet araçları için zorlu koşullara dayanıklı, uzun ömürlü ve yüksek marş basma gücüne sahip özel akü serileri.",
                    Gradient = "from-brand-navy via-brand-navy/90 to-brand-navy/80",
                    ImageUrl = "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?q=80&w=2000&auto=format&fit=crop",
                    SortOrder = 2,
                }
            );
        }

        if (!db.Features.Any())
        {
            db.Features.AddRange(
                new Feature { Icon = "Battery", Title = "AKÜ TAKVİYESİ", Description = "İstanbul Avrupa Yakası Tüm İlçelerine 24 Saat Akü Takviye Hizmeti Veriyoruz Maksimum Süre 30 Dakikadır", Gradient = "from-blue-500 to-cyan-400", GlowColor = "rgba(59, 130, 246, 0.3)", SortOrder = 0 },
                new Feature { Icon = "Truck", Title = "BİZ GELİYORUZ", Description = "İstanbul Avrupa Yakası Tüm İlçelerine 24 Saat Bulunduğunuz Konumda Akü Satış ve Montaj Hizmeti", Gradient = "from-orange-500 to-amber-400", GlowColor = "rgba(249, 115, 22, 0.3)", SortOrder = 1 },
                new Feature { Icon = "ShoppingBag", Title = "HER ÇEŞİT AKÜ SEÇENEĞİ", Description = "Dükkanımızda Her Çeşit Marka ve Bütçenize Uygun Akü Seçeneği Vardır", Gradient = "from-emerald-500 to-teal-400", GlowColor = "rgba(16, 185, 129, 0.3)", SortOrder = 2 },
                new Feature { Icon = "ShieldCheck", Title = "TAM GARANTİ", Description = "Satışa Sunduğumuz Tüm Aküler TSE Belgeli Olup Yetkili Firma Garantisi Altındadır", Gradient = "from-violet-500 to-purple-400", GlowColor = "rgba(139, 92, 246, 0.3)", SortOrder = 3 },
                new Feature { Icon = "Wrench", Title = "UZMAN TEKNİSYENLER", Description = "Eğitimli, Uzman Teknisyenler Eski Akünüzü Test Ederek Akü Takviyesi, Gerekiyorsa Değişim Önerisinde Bulunacaklardır", Gradient = "from-rose-500 to-pink-400", GlowColor = "rgba(244, 63, 94, 0.3)", SortOrder = 4 },
                new Feature { Icon = "Recycle", Title = "ÇEVREYE DUYARLI", Description = "Tüm Kullanılmış Eski Aküleri Geri Dönüşüme Kazandırıyoruz", Gradient = "from-sky-500 to-indigo-400", GlowColor = "rgba(14, 165, 233, 0.3)", SortOrder = 5 }
            );
        }

        if (!db.CompanyValues.Any())
        {
            db.CompanyValues.AddRange(
                new CompanyValue { Icon = "Shield", Title = "Güvenilirlik", Description = "TSE belgeli orijinal ürün garantisi", SortOrder = 0 },
                new CompanyValue { Icon = "Zap", Title = "Hız", Description = "30 dakika içerisinde yerinde servis", SortOrder = 1 },
                new CompanyValue { Icon = "Award", Title = "Uzmanlık", Description = "Eğitimli ve sertifikalı profesyonel ekip", SortOrder = 2 },
                new CompanyValue { Icon = "CheckCircle2", Title = "Müşteri Odaklı", Description = "%100 müşteri memnuniyeti garantisi", SortOrder = 3 }
            );
        }

        if (!db.NavLinks.Any())
        {
            var anasayfa = new NavLink { Label = "Anasayfa", Href = "/", SortOrder = 0, ShowInNavbar = true };
            var kurumsal = new NavLink { Label = "Kurumsal", Href = "/kurumsal", SortOrder = 1, ShowInNavbar = true };
            var urunler = new NavLink { Label = "Ürünler", Href = "/urunler", SortOrder = 2, ShowInNavbar = true };
            var blog = new NavLink { Label = "Blog", Href = "/blog", SortOrder = 3, ShowInNavbar = true };
            var iletisim = new NavLink { Label = "Bize Ulaşın", Href = "/iletisim", SortOrder = 4, ShowInNavbar = true };
            db.NavLinks.AddRange(anasayfa, kurumsal, urunler, blog, iletisim);
            await db.SaveChangesAsync();

            db.NavLinks.AddRange(
                new NavLink { Label = "Hakkımızda", Href = "/kurumsal", ParentId = kurumsal.Id, SortOrder = 0 },
                new NavLink { Label = "Markalar", Href = "/kurumsal/markalar", ParentId = kurumsal.Id, SortOrder = 1 },
                new NavLink { Label = "Otomobil Aküleri", Href = "/urunler/otomobil-akuleri", ParentId = urunler.Id, SortOrder = 0 },
                new NavLink { Label = "Start-Stop Aküler", Href = "/urunler/start-stop-akuler", ParentId = urunler.Id, SortOrder = 1 },
                new NavLink { Label = "Ağır Vasıta Akü", Href = "/urunler/agir-vasita-aku", ParentId = urunler.Id, SortOrder = 2 },
                new NavLink { Label = "Marin Aküleri", Href = "/urunler/marin-akuleri", ParentId = urunler.Id, SortOrder = 3 },

                new NavLink { Label = "Anasayfa", Href = "/", SortOrder = 0, ShowInNavbar = false, ShowInFooter = true, FooterGroup = "Kurumsal" },
                new NavLink { Label = "Hakkımızda", Href = "/kurumsal", SortOrder = 1, ShowInNavbar = false, ShowInFooter = true, FooterGroup = "Kurumsal" },
                new NavLink { Label = "Blog & Haberler", Href = "/blog", SortOrder = 2, ShowInNavbar = false, ShowInFooter = true, FooterGroup = "Kurumsal" },
                new NavLink { Label = "İletişim", Href = "/iletisim", SortOrder = 3, ShowInNavbar = false, ShowInFooter = true, FooterGroup = "Kurumsal" },

                new NavLink { Label = "Otomobil Aküleri", Href = "/urunler/otomobil-akuleri", SortOrder = 0, ShowInNavbar = false, ShowInFooter = true, FooterGroup = "Hizmet & Ürünler" },
                new NavLink { Label = "Start-Stop Aküler", Href = "/urunler/start-stop-akuler", SortOrder = 1, ShowInNavbar = false, ShowInFooter = true, FooterGroup = "Hizmet & Ürünler" },
                new NavLink { Label = "Ağır Vasıta Aküleri", Href = "/urunler/agir-vasita-aku", SortOrder = 2, ShowInNavbar = false, ShowInFooter = true, FooterGroup = "Hizmet & Ürünler" },
                new NavLink { Label = "7/24 Akü Takviye", Href = "/hizmetler", SortOrder = 3, ShowInNavbar = false, ShowInFooter = true, FooterGroup = "Hizmet & Ürünler" },
                new NavLink { Label = "Yerinde Montaj", Href = "/hizmetler", SortOrder = 4, ShowInNavbar = false, ShowInFooter = true, FooterGroup = "Hizmet & Ürünler" }
            );
        }

        if (!db.StaticPages.Any())
        {
            db.StaticPages.AddRange(
                new StaticPage
                {
                    Slug = "gizlilik",
                    Title = "Gizlilik Politikası",
                    ContentHtml = """
                        <h2>1. Bilgilerin Toplanması</h2>
                        <p>Web sitemizi ziyaret ettiğinizde, iletişim formlarını doldurduğunuzda veya müşteri hizmetlerimizle iletişime geçtiğinizde belirli kişisel bilgilerinizi toplayabiliriz. Bu bilgiler arasında adınız, e-posta adresiniz, telefon numaranız ve adres bilgileriniz yer alabilir.</p>
                        <h2>2. Bilgilerin Kullanımı</h2>
                        <p>Topladığımız bilgiler şu amaçlarla kullanılabilir:</p>
                        <ul>
                          <li>Size sunduğumuz hizmetleri iyileştirmek</li>
                          <li>Taleplerinize ve sorularınıza yanıt vermek</li>
                          <li>Randevu ve servis işlemlerinizi organize etmek</li>
                          <li>Pazarlama ve kampanya bildirimleri göndermek (onayınız dahilinde)</li>
                        </ul>
                        <h2>3. Bilgilerin Korunması</h2>
                        <p>Kişisel bilgilerinizin güvenliğini sağlamak için çeşitli güvenlik önlemleri uyguluyoruz. Verileriniz güvenli sunucularda saklanmakta olup, yetkisiz erişime, değiştirilmeye veya ifşa edilmeye karşı korunmaktadır.</p>
                        <h2>4. Çerezler (Cookies)</h2>
                        <p>Kullanıcı deneyimini geliştirmek amacıyla web sitemizde çerezler kullanılmaktadır. Çerezler, tarayıcınızın sabit diskinde saklanan küçük veri dosyalarıdır. Çerez kullanımını tarayıcı ayarlarınızdan dilediğiniz zaman kapatabilirsiniz.</p>
                        """,
                },
                new StaticPage
                {
                    Slug = "kvkk",
                    Title = "KVKK Aydınlatma Metni",
                    ContentHtml = """
                        <h2>Veri Sorumlusunun Kimliği</h2>
                        <p>6698 sayılı Kişisel Verilerin Korunması Kanunu ("KVKK") uyarınca, Start Stop Akü olarak, veri sorumlusu sıfatıyla, kişisel verilerinizi aşağıda açıklanan amaçlar kapsamında; hukuka ve dürüstlük kurallarına uygun bir şekilde işleyebilecek, kaydedebilecek, saklayabilecek, sınıflandırabilecek, güncelleyebilecek ve mevzuatın izin verdiği hallerde üçüncü kişilere aktarabileceğiz.</p>
                        <h2>Kişisel Verilerin İşlenme Amacı</h2>
                        <p>Toplanan kişisel verileriniz, şirketimiz tarafından sunulan ürün ve hizmetlerden sizleri faydalandırmak için gerekli çalışmaların iş birimlerimiz tarafından yapılması, satış ve satış sonrası destek süreçlerinin yürütülmesi, müşteri ilişkileri yönetiminin sağlanması amaçlarıyla işlenmektedir.</p>
                        <h2>İşlenen Kişisel Verilerin Kimlere ve Hangi Amaçla Aktarılabileceği</h2>
                        <p>Kişisel verileriniz, yukarıda belirtilen amaçların gerçekleştirilmesi doğrultusunda, iş ortaklarımıza, tedarikçilerimize, kanunen yetkili kamu kurumlarına ve özel kişilere KVKK'nın 8. ve 9. maddelerinde belirtilen kişisel veri işleme şartları ve amaçları çerçevesinde aktarılabilecektir.</p>
                        <h2>Kişisel Veri Sahibinin Hakları (Madde 11)</h2>
                        <ul>
                          <li>Kişisel verilerinin işlenip işlenmediğini öğrenme,</li>
                          <li>Kişisel verileri işlenmişse buna ilişkin bilgi talep etme,</li>
                          <li>Kişisel verilerin işlenme amacını ve bunların amacına uygun kullanılıp kullanılmadığını öğrenme,</li>
                          <li>Yurt içinde veya yurt dışında kişisel verilerin aktarıldığı üçüncü kişileri bilme,</li>
                          <li>Kişisel verilerin eksik veya yanlış işlenmiş olması hâlinde bunların düzeltilmesini isteme.</li>
                        </ul>
                        """,
                },
                new StaticPage
                {
                    Slug = "sartlar",
                    Title = "Kullanım Şartları",
                    ContentHtml = """
                        <h2>1. Taraflar ve Kapsam</h2>
                        <p>Bu Kullanım Şartları, Start Stop Akü web sitesini ziyaret eden ve sunulan hizmetlerden yararlanan tüm kullanıcılar için geçerlidir. Web sitemizi kullanarak bu şartları tamamen kabul etmiş sayılırsınız.</p>
                        <h2>2. Hizmetlerin Kullanımı</h2>
                        <p>Kullanıcılar, site üzerinden sunulan içerik ve hizmetleri hukuka uygun, sitenin amacına ters düşmeyecek şekilde kullanmakla yükümlüdür. Web sitemizin işleyişini bozucu veya yavaşlatıcı herhangi bir işlem yapılamaz.</p>
                        <h2>3. Fikri Mülkiyet Hakları</h2>
                        <p>Web sitemizde yer alan tüm tasarım, metin, grafik, logo, görseller ve diğer tüm içeriklerin fikri mülkiyet hakları Start Stop Akü'ye aittir. Önceden yazılı izin alınmaksızın bu içerikler kopyalanamaz, çoğaltılamaz veya başka mecralarda kullanılamaz.</p>
                        <h2>4. Sorumluluğun Sınırlandırılması</h2>
                        <p>Start Stop Akü, web sitesinde yer alan bilgilerin doğruluğu ve güncelliği için azami gayreti göstermekle birlikte, olası yazım ve bilgi hatalarından kaynaklanabilecek durumlarda sorumluluk kabul etmez. Sunulan hizmetler "olduğu gibi" sağlanmaktadır.</p>
                        <h2>5. Değişiklikler</h2>
                        <p>Şirketimiz, işbu Kullanım Şartları metnini dilediği zaman, kullanıcılara önceden haber vermeksizin değiştirme hakkını saklı tutar. Değişiklikler sitede yayımlandığı andan itibaren geçerlilik kazanır.</p>
                        """,
                }
            );
        }

        if (!db.SiteSettings.Any())
        {
            db.SiteSettings.Add(new SiteSettings
            {
                Phone = "+90 555 123 45 67",
                WhatsApp = "+90 555 123 45 67",
                Email = "info@startstopaku.com",
                Address = "Atatürk Mah. Akü Sok. No:1, Fatih / İstanbul",
                ExperienceYearsLabel = "15+",
                CustomerCountLabel = "10K+",
                WorkingHoursLabel = "7/24",
                AboutText = "Start Stop Akü, araç aküleri konusundaki derin uzmanlığı ve koşulsuz müşteri memnuniyeti odaklı yaklaşımıyla sektörde öne çıkan öncü bir firmadır. Yılların getirdiği paha biçilemez deneyimle, en yüksek kaliteli akü çözümlerini sunarak araçlarınızın performansını maksimize etmeyi ve yolculuk güvenliğinizi sağlamayı temel hedefimiz olarak belirledik. Geniş ürün yelpazemizle hem bireysel kullanıcıların hem de kurumsal filoların ihtiyaçlarına nokta atışı çözümler üretiyor; 7/24 mobil servis ağımızla yolda kalma stresini tarihe karıştıran yenilikçi hizmetler sunuyoruz.",
                Vision = "Akü sektöründe teknolojik gelişmeleri yakından takip ederek, müşteri memnuniyetini en üst düzeyde tutan, çevreye duyarlı ve sürekli gelişime açık yapımızla Türkiye'nin en güvenilir ve en çok tercih edilen akü tedarik ve servis markası olmak.",
                Mission = "Müşterilerimizin araç enerji ihtiyaçlarını en hızlı, en güvenilir ve ekonomik şekilde karşılamak. 7/24 kesintisiz hizmet anlayışımız ve uzman kadromuzla, yolda kalma endişesini ortadan kaldırarak hayatı kolaylaştıran kesin çözümler sunmak.",
                MetaTitle = "Start Stop Akü | Kaliteli ve Güvenilir Akü Çözümleri",
                MetaDescription = "Start Stop Akü — 7/24 acil akü yardım servisi, akü satışı, montaj ve değişim hizmeti. Otomobil, ağır vasıta, start-stop ve marin aküleri. Profesyonel ekip, uygun fiyat, hızlı servis.",
                MetaKeywords = "akü, oto akü, akü değişimi, akü takviye, start-stop akü, 7/24 akü servisi, İstanbul akücü",
            });
        }

        if (!db.SocialLinks.Any())
        {
            db.SocialLinks.AddRange(
                new SocialLink { Platform = "Facebook", Url = "#", Icon = "Facebook", SortOrder = 0 },
                new SocialLink { Platform = "Twitter", Url = "#", Icon = "Twitter", SortOrder = 1 },
                new SocialLink { Platform = "Instagram", Url = "#", Icon = "Instagram", SortOrder = 2 },
                new SocialLink { Platform = "LinkedIn", Url = "#", Icon = "Linkedin", SortOrder = 3 },
                new SocialLink { Platform = "YouTube", Url = "#", Icon = "Youtube", SortOrder = 4 }
            );
        }

        if (!db.PageSeos.Any())
        {
            db.PageSeos.AddRange(
                new PageSeo
                {
                    PageKey = "kurumsal", Label = "Kurumsal / Hakkımızda", Path = "/kurumsal",
                    MetaTitle = "Hakkımızda | Start Stop Akü",
                    MetaDescription = "Yılların verdiği tecrübe ile aracınızın gücüne güç katıyoruz. Start Stop Akü olarak her zaman yanınızdayız.",
                },
                new PageSeo
                {
                    PageKey = "markalar", Label = "Çalıştığımız Markalar", Path = "/kurumsal/markalar",
                    MetaTitle = "Çalıştığımız Markalar | Start Stop Akü",
                    MetaDescription = "Dünyanın ve Türkiye'nin en seçkin akü markalarını, orijinal ürün garantisi ve uygun fiyatlarla sizlere sunuyoruz.",
                },
                new PageSeo
                {
                    PageKey = "urunler", Label = "Ürünler (Ana Sayfa)", Path = "/urunler",
                    MetaTitle = "Ürün Gruplarımız | Start Stop Akü",
                    MetaDescription = "Aracınızın ihtiyacı olan her türlü akü çözümünü, dünyanın en iyi markaları ve uygun fiyat garantisiyle sunuyoruz.",
                },
                new PageSeo
                {
                    PageKey = "hizmetler", Label = "Hizmetlerimiz", Path = "/hizmetler",
                    MetaTitle = "Hizmetlerimiz | Start Stop Akü",
                    MetaDescription = "İstanbul'un neresinde olursanız olun, akü ile ilgili tüm sorunlarınızda yanınızdayız. Profesyonel, hızlı ve güvenilir hizmet.",
                },
                new PageSeo
                {
                    PageKey = "blog", Label = "Blog & Haberler", Path = "/blog",
                    MetaTitle = "Blog & Haberler | Start Stop Akü",
                    MetaDescription = "Akü bakımı, doğru akü seçimi, kış hazırlıkları ve sektörel gelişmelerle ilgili tüm merak ettikleriniz.",
                },
                new PageSeo
                {
                    PageKey = "iletisim", Label = "Bize Ulaşın", Path = "/iletisim",
                    MetaTitle = "İletişim | Start Stop Akü",
                    MetaDescription = "Akü ihtiyacınız, destek talepleriniz veya sorularınız için 7/24 yanınızdayız. Hemen bize ulaşın.",
                }
            );
        }

        await db.SaveChangesAsync();
    }

    private static Product MakeProduct(string name, string brand, string capacity, string cca, string slug, bool isPopular, int sortOrder)
    {
        return new Product
        {
            Name = name,
            Slug = slug,
            Brand = brand,
            Capacity = capacity,
            Cca = cca,
            IsPopular = isPopular,
            SortOrder = sortOrder,
            Description = $"{name} modelimiz, aracınızın enerji ihtiyacını en üst düzeyde karşılamak üzere tasarlanmıştır. Yüksek performans ve uzun ömür bir arada.",
            DetailItems = new List<ProductDetailItem>
            {
                new() { Type = ProductDetailItemType.Feature, Text = "Özel alaşımlı ızgara yapısı ile korozyona karşı yüksek direnç.", SortOrder = 0 },
                new() { Type = ProductDetailItemType.Feature, Text = "Zorlu hava koşullarında (-40°C ile +60°C arası) sorunsuz marş basma.", SortOrder = 1 },
                new() { Type = ProductDetailItemType.Feature, Text = "Tam kapalı (bakımsız) tasarım sayesinde su/asit sızıntısı yapmaz.", SortOrder = 2 },
                new() { Type = ProductDetailItemType.Feature, Text = "Özel alev tutucu filtre sistemi ile yüksek güvenlik sağlar.", SortOrder = 3 },
                new() { Type = ProductDetailItemType.Feature, Text = "Kısa devre önleyici özel separatörler kullanılmıştır.", SortOrder = 4 },
                new() { Type = ProductDetailItemType.Feature, Text = "Üstün şarj kabul kapasitesi ile hızlı toparlanma.", SortOrder = 5 },
                new() { Type = ProductDetailItemType.Benefit, Text = "Arıza ve yolda kalma riskini en aza indirir.", SortOrder = 0 },
                new() { Type = ProductDetailItemType.Benefit, Text = "Uzun servis ömrü ile bütçenize katkı sağlar.", SortOrder = 1 },
                new() { Type = ProductDetailItemType.Benefit, Text = "Araç içindeki elektronik donanımların (klima, multimedya vs.) kesintisiz çalışmasını destekler.", SortOrder = 2 },
                new() { Type = ProductDetailItemType.Benefit, Text = "Çevre dostu üretim süreçleriyle karbon ayak izini azaltır.", SortOrder = 3 },
                new() { Type = ProductDetailItemType.Benefit, Text = "Orijinal ekipman (OE) standartlarına tam uyumluluk gösterir.", SortOrder = 4 },
            },
        };
    }
}
