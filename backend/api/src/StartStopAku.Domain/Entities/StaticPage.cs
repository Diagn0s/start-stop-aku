using StartStopAku.Domain.Common;

namespace StartStopAku.Domain.Entities;

public class StaticPage : Entity
{
    public string Slug { get; set; } = string.Empty;
    public string Title { get; set; } = string.Empty;
    public string ContentHtml { get; set; } = string.Empty;
    public string? MetaTitle { get; set; }
    public string? MetaDescription { get; set; }
    public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
}
