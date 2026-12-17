using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using StartStopAku.Domain.Entities;

namespace StartStopAku.Infrastructure.Persistence.Configurations;

public class ContactMessageConfiguration : IEntityTypeConfiguration<ContactMessage>
{
    public void Configure(EntityTypeBuilder<ContactMessage> builder)
    {
        builder.Property(x => x.Name).HasMaxLength(200).IsRequired();
        builder.Property(x => x.Phone).HasMaxLength(50);
        builder.Property(x => x.Email).HasMaxLength(200);
        builder.Property(x => x.Subject).HasMaxLength(200);
        builder.Property(x => x.Message).HasMaxLength(4000).IsRequired();
    }
}

public class MediaAssetConfiguration : IEntityTypeConfiguration<MediaAsset>
{
    public void Configure(EntityTypeBuilder<MediaAsset> builder)
    {
        builder.Property(x => x.FileName).HasMaxLength(300).IsRequired();
        builder.Property(x => x.Url).HasMaxLength(1000).IsRequired();
        builder.Property(x => x.MimeType).HasMaxLength(150);
    }
}

public class CustomScriptConfiguration : IEntityTypeConfiguration<CustomScript>
{
    public void Configure(EntityTypeBuilder<CustomScript> builder)
    {
        builder.Property(x => x.Name).HasMaxLength(200).IsRequired();
        builder.Property(x => x.Code).HasMaxLength(4000).IsRequired();
        builder.Property(x => x.Placement).HasConversion<string>().HasMaxLength(20);
    }
}
