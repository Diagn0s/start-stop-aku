using StartStopAku.Domain.Common;

namespace StartStopAku.Domain.Entities;

public class BlogPost : AuditableEntity
{
    public string Title { get; set; } = string.Empty;
    public string Slug { get; set; } = string.Empty;
    public string Excerpt { get; set; } = string.Empty;
    public string ContentHtml { get; set; } = string.Empty;
    public string? CoverImageUrl { get; set; }
    public string Gradient { get; set; } = string.Empty;
    public string Tag { get; set; } = string.Empty;
    public string Author { get; set; } = "Editör Ekibi";
    public int ReadMinutes { get; set; } = 5;
    public DateTime PublishedAt { get; set; } = DateTime.UtcNow;
    public bool IsPublished { get; set; } = true;
    public string? MetaTitle { get; set; }
    public string? MetaDescription { get; set; }
}
