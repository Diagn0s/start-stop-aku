using StartStopAku.Domain.Common;

namespace StartStopAku.Domain.Entities;

public class NavLink : Entity
{
    public string Label { get; set; } = string.Empty;
    public string Href { get; set; } = string.Empty;
    public int? ParentId { get; set; }
    public NavLink? Parent { get; set; }
    public ICollection<NavLink> Children { get; set; } = new List<NavLink>();
    public int SortOrder { get; set; }
    public bool ShowInNavbar { get; set; } = true;
    public bool ShowInFooter { get; set; }
    public string? FooterGroup { get; set; }
    public bool IsActive { get; set; } = true;
    public bool CategoryMode { get; set; }
}
