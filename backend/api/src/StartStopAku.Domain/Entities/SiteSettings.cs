using StartStopAku.Domain.Common;

namespace StartStopAku.Domain.Entities;

public class SiteSettings : Entity
{
    public string Phone { get; set; } = string.Empty;
    public string WhatsApp { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string Address { get; set; } = string.Empty;
    public string ExperienceYearsLabel { get; set; } = string.Empty;
    public string CustomerCountLabel { get; set; } = string.Empty;
    public string WorkingHoursLabel { get; set; } = string.Empty;
    public string AboutText { get; set; } = string.Empty;
    public string Vision { get; set; } = string.Empty;
    public string Mission { get; set; } = string.Empty;
    public string MetaTitle { get; set; } = string.Empty;
    public string MetaDescription { get; set; } = string.Empty;
    public string MetaKeywords { get; set; } = string.Empty;

    // Homepage / Kurumsal content blocks
    public string AboutSectionTitle { get; set; } = "Yola Çıkmanın Güvencesi";
    public string? AboutSectionImageUrl { get; set; }
    public string FeaturesSectionTitle { get; set; } = "Farkımızı Keşfedin";
    public string FeaturesSectionDescription { get; set; } = "Kaliteli hizmet, güvenilir ürünler ve profesyonel ekibimizle yanınızdayız";
    public string CtaTitle { get; set; } = "Profesyonel Çözüm Ortağınız";
    public string CtaDescription { get; set; } = "Aracınıza en uygun aküyü bulmak ve yerinde ücretsiz montaj avantajından yararlanmak için uzman ekibimiz 7/24 hizmetinizde.";

    // Google Maps
    public string? GoogleMapsEmbedUrl { get; set; }

    // SMTP / e-posta bildirimleri
    public bool SmtpEnabled { get; set; }
    public string? SmtpHost { get; set; }
    public int? SmtpPort { get; set; }
    public string? SmtpUsername { get; set; }
    public string? SmtpPassword { get; set; }
    public bool SmtpUseSsl { get; set; } = true;
    public string? SmtpSenderEmail { get; set; }
    public string? SmtpSenderName { get; set; }
    public string? SmtpRecipientEmail { get; set; }

    public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
}
