using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using StartStopAku.Domain.Entities;

namespace StartStopAku.Infrastructure.Persistence.Configurations;

public class ProductCategoryConfiguration : IEntityTypeConfiguration<ProductCategory>
{
    public void Configure(EntityTypeBuilder<ProductCategory> builder)
    {
        builder.Property(x => x.Name).HasMaxLength(200).IsRequired();
        builder.Property(x => x.Slug).HasMaxLength(200).IsRequired();
        builder.Property(x => x.Description).HasMaxLength(1000);
        builder.Property(x => x.Icon).HasMaxLength(100);
        builder.Property(x => x.Gradient).HasMaxLength(200);
        builder.Property(x => x.ImageUrl).HasMaxLength(1000);
        builder.Property(x => x.MetaTitle).HasMaxLength(300);
        builder.Property(x => x.MetaDescription).HasMaxLength(500);
        builder.HasIndex(x => x.Slug).IsUnique();

        builder.HasMany(x => x.Features)
            .WithOne(x => x.ProductCategory)
            .HasForeignKey(x => x.ProductCategoryId)
            .OnDelete(DeleteBehavior.Cascade);

        builder.HasMany(x => x.Products)
            .WithOne(x => x.ProductCategory)
            .HasForeignKey(x => x.ProductCategoryId)
            .OnDelete(DeleteBehavior.Restrict);

        builder.HasOne(x => x.ParentCategory)
            .WithMany(x => x.SubCategories)
            .HasForeignKey(x => x.ParentCategoryId)
            .OnDelete(DeleteBehavior.Restrict);
    }
}

public class ProductCategoryFeatureConfiguration : IEntityTypeConfiguration<ProductCategoryFeature>
{
    public void Configure(EntityTypeBuilder<ProductCategoryFeature> builder)
    {
        builder.Property(x => x.Text).HasMaxLength(200).IsRequired();
    }
}

public class ProductConfiguration : IEntityTypeConfiguration<Product>
{
    public void Configure(EntityTypeBuilder<Product> builder)
    {
        builder.Property(x => x.Name).HasMaxLength(300).IsRequired();
        builder.Property(x => x.Slug).HasMaxLength(300).IsRequired();
        builder.Property(x => x.Brand).HasMaxLength(150).IsRequired();
        builder.Property(x => x.Capacity).HasMaxLength(50).IsRequired();
        builder.Property(x => x.Cca).HasMaxLength(50);
        builder.Property(x => x.ImageUrl).HasMaxLength(1000);
        builder.Property(x => x.TextColor).HasMaxLength(20);
        builder.Property(x => x.Description).HasMaxLength(4000);
        builder.Property(x => x.MetaTitle).HasMaxLength(300);
        builder.Property(x => x.MetaDescription).HasMaxLength(500);
        builder.HasIndex(x => x.Slug).IsUnique();

        builder.HasMany(x => x.DetailItems)
            .WithOne(x => x.Product)
            .HasForeignKey(x => x.ProductId)
            .OnDelete(DeleteBehavior.Cascade);
    }
}

public class ProductDetailItemConfiguration : IEntityTypeConfiguration<ProductDetailItem>
{
    public void Configure(EntityTypeBuilder<ProductDetailItem> builder)
    {
        builder.Property(x => x.Text).HasMaxLength(500).IsRequired();
    }
}
