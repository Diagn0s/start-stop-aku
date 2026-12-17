using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using StartStopAku.Domain.Entities;
using StartStopAku.Infrastructure.Persistence;

namespace StartStopAku.Api.Controllers;

public record BrandDto(
    int Id, string Name, string Slug, string Description, string Tag, string? LogoUrl,
    string Gradient, bool ShowInMarquee, bool ShowOnBrandsPage, int SortOrder, bool IsActive);

public record SaveBrandRequest(
    string Name, string Slug, string Description, string Tag, string? LogoUrl,
    string Gradient, bool ShowInMarquee, bool ShowOnBrandsPage, int SortOrder, bool IsActive);

[ApiController]
[Route("api/brands")]
public class BrandsController : ControllerBase
{
    private readonly AppDbContext _db;

    public BrandsController(AppDbContext db)
    {
        _db = db;
    }

    [HttpGet]
    public async Task<ActionResult<List<BrandDto>>> GetAll([FromQuery] bool all = false)
    {
        var query = _db.Brands.AsQueryable();
        if (!(all && User.Identity?.IsAuthenticated == true)) query = query.Where(b => b.IsActive);
        var brands = await query.OrderBy(b => b.SortOrder).ToListAsync();
        return Ok(brands.Select(ToDto));
    }

    [Authorize]
    [HttpPost]
    public async Task<ActionResult<BrandDto>> Create(SaveBrandRequest request)
    {
        var brand = MapToEntity(new Brand(), request);
        _db.Brands.Add(brand);
        await _db.SaveChangesAsync();
        return Ok(ToDto(brand));
    }

    [Authorize]
    [HttpPost("{id:int}")]
    public async Task<ActionResult<BrandDto>> Update(int id, SaveBrandRequest request)
    {
        var brand = await _db.Brands.FindAsync(id);
        if (brand is null) return NotFound();
        MapToEntity(brand, request);
        await _db.SaveChangesAsync();
        return Ok(ToDto(brand));
    }

    [Authorize]
    [HttpPost("{id:int}/delete")]
    public async Task<IActionResult> Delete(int id)
    {
        var brand = await _db.Brands.FindAsync(id);
        if (brand is null) return NotFound();
        _db.Brands.Remove(brand);
        await _db.SaveChangesAsync();
        return NoContent();
    }

    private static Brand MapToEntity(Brand b, SaveBrandRequest r)
    {
        b.Name = r.Name;
        b.Slug = r.Slug;
        b.Description = r.Description;
        b.Tag = r.Tag;
        b.LogoUrl = r.LogoUrl;
        b.Gradient = r.Gradient;
        b.ShowInMarquee = r.ShowInMarquee;
        b.ShowOnBrandsPage = r.ShowOnBrandsPage;
        b.SortOrder = r.SortOrder;
        b.IsActive = r.IsActive;
        return b;
    }

    private static BrandDto ToDto(Brand b) => new(
        b.Id, b.Name, b.Slug, b.Description, b.Tag, b.LogoUrl, b.Gradient,
        b.ShowInMarquee, b.ShowOnBrandsPage, b.SortOrder, b.IsActive);
}
