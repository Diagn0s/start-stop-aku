using StartStopAku.Domain.Common;

namespace StartStopAku.Domain.Entities;

public class Feature : Entity
{
    public string Icon { get; set; } = string.Empty;
    public string Title { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public string Gradient { get; set; } = string.Empty;
    public string GlowColor { get; set; } = string.Empty;
    public int SortOrder { get; set; }
    public bool IsActive { get; set; } = true;
}
