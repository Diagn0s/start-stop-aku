using StartStopAku.Domain.Common;

namespace StartStopAku.Domain.Entities;

public class PageSeo : AuditableEntity
{
    public string PageKey { get; set; } = string.Empty;
    public string Label { get; set; } = string.Empty;
    public string Path { get; set; } = string.Empty;
    public string? MetaTitle { get; set; }
    public string? MetaDescription { get; set; }
}
