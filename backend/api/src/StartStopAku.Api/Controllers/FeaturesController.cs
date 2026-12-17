using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using StartStopAku.Domain.Entities;
using StartStopAku.Infrastructure.Persistence;

namespace StartStopAku.Api.Controllers;

public record FeatureDto(int Id, string Icon, string Title, string Description, string Gradient, string GlowColor, int SortOrder, bool IsActive);

public record SaveFeatureRequest(string Icon, string Title, string Description, string Gradient, string GlowColor, int SortOrder, bool IsActive);

[ApiController]
[Route("api/features")]
public class FeaturesController : ControllerBase
{
    private readonly AppDbContext _db;

    public FeaturesController(AppDbContext db)
    {
        _db = db;
    }

    [HttpGet]
    public async Task<ActionResult<List<FeatureDto>>> GetAll([FromQuery] bool all = false)
    {
        var query = _db.Features.AsQueryable();
        if (!(all && User.Identity?.IsAuthenticated == true)) query = query.Where(f => f.IsActive);
        var features = await query.OrderBy(f => f.SortOrder).ToListAsync();
        return Ok(features.Select(ToDto));
    }

    [Authorize]
    [HttpPost]
    public async Task<ActionResult<FeatureDto>> Create(SaveFeatureRequest request)
    {
        var feature = MapToEntity(new Feature(), request);
        _db.Features.Add(feature);
        await _db.SaveChangesAsync();
        return Ok(ToDto(feature));
    }

    [Authorize]
    [HttpPost("{id:int}")]
    public async Task<ActionResult<FeatureDto>> Update(int id, SaveFeatureRequest request)
    {
        var feature = await _db.Features.FindAsync(id);
        if (feature is null) return NotFound();
        MapToEntity(feature, request);
        await _db.SaveChangesAsync();
        return Ok(ToDto(feature));
    }

    [Authorize]
    [HttpPost("{id:int}/delete")]
    public async Task<IActionResult> Delete(int id)
    {
        var feature = await _db.Features.FindAsync(id);
        if (feature is null) return NotFound();
        _db.Features.Remove(feature);
        await _db.SaveChangesAsync();
        return NoContent();
    }

    private static Feature MapToEntity(Feature f, SaveFeatureRequest r)
    {
        f.Icon = r.Icon;
        f.Title = r.Title;
        f.Description = r.Description;
        f.Gradient = r.Gradient;
        f.GlowColor = r.GlowColor;
        f.SortOrder = r.SortOrder;
        f.IsActive = r.IsActive;
        return f;
    }

    private static FeatureDto ToDto(Feature f) => new(f.Id, f.Icon, f.Title, f.Description, f.Gradient, f.GlowColor, f.SortOrder, f.IsActive);
}
