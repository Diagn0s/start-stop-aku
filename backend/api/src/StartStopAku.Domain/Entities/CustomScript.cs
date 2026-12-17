using StartStopAku.Domain.Common;

namespace StartStopAku.Domain.Entities;

public enum ScriptPlacement
{
    Head,
    Body,
}

public class CustomScript : AuditableEntity
{
    public string Name { get; set; } = string.Empty;
    public string Code { get; set; } = string.Empty;
    public ScriptPlacement Placement { get; set; } = ScriptPlacement.Head;
    public bool IsActive { get; set; } = true;
    public int SortOrder { get; set; }
}
