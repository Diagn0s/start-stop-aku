using StartStopAku.Domain.Common;

namespace StartStopAku.Domain.Entities;

public class Brand : Entity
{
    public string Name { get; set; } = string.Empty;
    public string Slug { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public string Tag { get; set; } = string.Empty;
    public string? LogoUrl { get; set; }
    public string Gradient { get; set; } = string.Empty;
    public bool ShowInMarquee { get; set; } = true;
    public bool ShowOnBrandsPage { get; set; } = true;
    public int SortOrder { get; set; }
    public bool IsActive { get; set; } = true;
}
