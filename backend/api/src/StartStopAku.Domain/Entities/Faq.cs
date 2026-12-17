using StartStopAku.Domain.Common;

namespace StartStopAku.Domain.Entities;

public class Faq : Entity
{
    public string Question { get; set; } = string.Empty;
    public string Answer { get; set; } = string.Empty;
    public int SortOrder { get; set; }
    public bool IsActive { get; set; } = true;
}
