using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using StartStopAku.Domain.Entities;

namespace StartStopAku.Infrastructure.Persistence.Configurations;

public class NavLinkConfiguration : IEntityTypeConfiguration<NavLink>
{
    public void Configure(EntityTypeBuilder<NavLink> builder)
    {
        builder.Property(x => x.Label).HasMaxLength(150).IsRequired();
        builder.Property(x => x.Href).HasMaxLength(500).IsRequired();
        builder.Property(x => x.FooterGroup).HasMaxLength(100);

        builder.HasOne(x => x.Parent)
            .WithMany(x => x.Children)
            .HasForeignKey(x => x.ParentId)
            .OnDelete(DeleteBehavior.Restrict);
    }
}

public class StaticPageConfiguration : IEntityTypeConfiguration<StaticPage>
{
    public void Configure(EntityTypeBuilder<StaticPage> builder)
    {
        builder.Property(x => x.Slug).HasMaxLength(150).IsRequired();
        builder.Property(x => x.Title).HasMaxLength(300).IsRequired();
        builder.Property(x => x.ContentHtml).HasColumnType("nvarchar(max)");
        builder.Property(x => x.MetaTitle).HasMaxLength(300);
        builder.Property(x => x.MetaDescription).HasMaxLength(500);
        builder.HasIndex(x => x.Slug).IsUnique();
    }
}

public class PageSeoConfiguration : IEntityTypeConfiguration<PageSeo>
{
    public void Configure(EntityTypeBuilder<PageSeo> builder)
    {
        builder.Property(x => x.PageKey).HasMaxLength(100).IsRequired();
        builder.Property(x => x.Label).HasMaxLength(150).IsRequired();
        builder.Property(x => x.Path).HasMaxLength(300).IsRequired();
        builder.Property(x => x.MetaTitle).HasMaxLength(300);
        builder.Property(x => x.MetaDescription).HasMaxLength(500);
        builder.HasIndex(x => x.PageKey).IsUnique();
    }
}

public class SiteSettingsConfiguration : IEntityTypeConfiguration<SiteSettings>
{
    public void Configure(EntityTypeBuilder<SiteSettings> builder)
    {
        builder.Property(x => x.Phone).HasMaxLength(50);
        builder.Property(x => x.WhatsApp).HasMaxLength(50);
        builder.Property(x => x.Email).HasMaxLength(200);
        builder.Property(x => x.Address).HasMaxLength(500);
        builder.Property(x => x.ExperienceYearsLabel).HasMaxLength(20);
        builder.Property(x => x.CustomerCountLabel).HasMaxLength(20);
        builder.Property(x => x.WorkingHoursLabel).HasMaxLength(50);
        builder.Property(x => x.AboutText).HasColumnType("nvarchar(max)");
        builder.Property(x => x.Vision).HasMaxLength(2000);
        builder.Property(x => x.Mission).HasMaxLength(2000);
        builder.Property(x => x.MetaTitle).HasMaxLength(300);
        builder.Property(x => x.MetaDescription).HasMaxLength(500);
        builder.Property(x => x.MetaKeywords).HasMaxLength(500);

        builder.Property(x => x.AboutSectionTitle).HasMaxLength(300);
        builder.Property(x => x.AboutSectionImageUrl).HasMaxLength(1000);
        builder.Property(x => x.FeaturesSectionTitle).HasMaxLength(300);
        builder.Property(x => x.FeaturesSectionDescription).HasMaxLength(500);
        builder.Property(x => x.CtaTitle).HasMaxLength(300);
        builder.Property(x => x.CtaDescription).HasMaxLength(500);

        builder.Property(x => x.GoogleMapsEmbedUrl).HasMaxLength(2000);

        builder.Property(x => x.SmtpHost).HasMaxLength(200);
        builder.Property(x => x.SmtpUsername).HasMaxLength(200);
        builder.Property(x => x.SmtpPassword).HasMaxLength(500);
        builder.Property(x => x.SmtpSenderEmail).HasMaxLength(200);
        builder.Property(x => x.SmtpSenderName).HasMaxLength(200);
        builder.Property(x => x.SmtpRecipientEmail).HasMaxLength(200);
    }
}

public class SocialLinkConfiguration : IEntityTypeConfiguration<SocialLink>
{
    public void Configure(EntityTypeBuilder<SocialLink> builder)
    {
        builder.Property(x => x.Platform).HasMaxLength(50).IsRequired();
        builder.Property(x => x.Url).HasMaxLength(500).IsRequired();
        builder.Property(x => x.Icon).HasMaxLength(50);
    }
}
