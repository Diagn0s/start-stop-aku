using StartStopAku.Domain.Common;

namespace StartStopAku.Domain.Entities;

public class SocialLink : Entity
{
    public string Platform { get; set; } = string.Empty;
    public string Url { get; set; } = string.Empty;
    public string Icon { get; set; } = string.Empty;
    public int SortOrder { get; set; }
    public bool IsActive { get; set; } = true;
}
