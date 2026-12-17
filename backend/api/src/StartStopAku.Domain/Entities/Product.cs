using StartStopAku.Domain.Common;

namespace StartStopAku.Domain.Entities;

public class Product : AuditableEntity
{
    public int ProductCategoryId { get; set; }
    public ProductCategory ProductCategory { get; set; } = null!;

    public string Name { get; set; } = string.Empty;
    public string Slug { get; set; } = string.Empty;
    public string Brand { get; set; } = string.Empty;
    public string Capacity { get; set; } = string.Empty;
    public string? Cca { get; set; }
    public string? ImageUrl { get; set; }
    public string? TextColor { get; set; }
    public bool IsPopular { get; set; }
    public string Description { get; set; } = string.Empty;
    public int SortOrder { get; set; }
    public bool IsActive { get; set; } = true;
    public string? MetaTitle { get; set; }
    public string? MetaDescription { get; set; }

    public ICollection<ProductDetailItem> DetailItems { get; set; } = new List<ProductDetailItem>();
}

public enum ProductDetailItemType
{
    Feature = 0,
    Benefit = 1,
}

public class ProductDetailItem : Entity
{
    public int ProductId { get; set; }
    public Product Product { get; set; } = null!;
    public ProductDetailItemType Type { get; set; }
    public string Text { get; set; } = string.Empty;
    public int SortOrder { get; set; }
}
