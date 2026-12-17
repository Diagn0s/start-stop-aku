using Microsoft.EntityFrameworkCore;
using StartStopAku.Domain.Entities;

namespace StartStopAku.Infrastructure.Persistence;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
    {
    }

    public DbSet<AdminUser> AdminUsers => Set<AdminUser>();
    public DbSet<RefreshToken> RefreshTokens => Set<RefreshToken>();
    public DbSet<ProductCategory> ProductCategories => Set<ProductCategory>();
    public DbSet<ProductCategoryFeature> ProductCategoryFeatures => Set<ProductCategoryFeature>();
    public DbSet<Product> Products => Set<Product>();
    public DbSet<ProductDetailItem> ProductDetailItems => Set<ProductDetailItem>();
    public DbSet<BlogPost> BlogPosts => Set<BlogPost>();
    public DbSet<Faq> Faqs => Set<Faq>();
    public DbSet<Brand> Brands => Set<Brand>();
    public DbSet<Service> Services => Set<Service>();
    public DbSet<HeroSlide> HeroSlides => Set<HeroSlide>();
    public DbSet<Feature> Features => Set<Feature>();
    public DbSet<CompanyValue> CompanyValues => Set<CompanyValue>();
    public DbSet<NavLink> NavLinks => Set<NavLink>();
    public DbSet<StaticPage> StaticPages => Set<StaticPage>();
    public DbSet<SiteSettings> SiteSettings => Set<SiteSettings>();
    public DbSet<SocialLink> SocialLinks => Set<SocialLink>();
    public DbSet<ContactMessage> ContactMessages => Set<ContactMessage>();
    public DbSet<MediaAsset> MediaAssets => Set<MediaAsset>();
    public DbSet<CustomScript> CustomScripts => Set<CustomScript>();
    public DbSet<PageSeo> PageSeos => Set<PageSeo>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.ApplyConfigurationsFromAssembly(typeof(AppDbContext).Assembly);
        base.OnModelCreating(modelBuilder);
    }
}
