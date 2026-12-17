using StartStopAku.Domain.Common;

namespace StartStopAku.Domain.Entities;

public enum ServiceSection
{
    Home = 0,
    ServicesPage = 1,
}

public class Service : Entity
{
    public ServiceSection Section { get; set; }
    public string Icon { get; set; } = string.Empty;
    public string Title { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public string Gradient { get; set; } = string.Empty;
    public int SortOrder { get; set; }
    public bool IsActive { get; set; } = true;
}
