using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using StartStopAku.Domain.Entities;
using StartStopAku.Infrastructure.Persistence;

namespace StartStopAku.Api.Controllers;

public record NavLinkDto(
    int Id, string Label, string Href, int? ParentId, int SortOrder,
    bool ShowInNavbar, bool ShowInFooter, string? FooterGroup, bool IsActive, bool CategoryMode);

public record SaveNavLinkRequest(
    string Label, string Href, int? ParentId, int SortOrder,
    bool ShowInNavbar, bool ShowInFooter, string? FooterGroup, bool IsActive, bool CategoryMode);

[ApiController]
[Route("api/nav-links")]
public class NavLinksController : ControllerBase
{
    private readonly AppDbContext _db;

    public NavLinksController(AppDbContext db)
    {
        _db = db;
    }

    [HttpGet]
    public async Task<ActionResult<List<NavLinkDto>>> GetAll([FromQuery] bool all = false)
    {
        var query = _db.NavLinks.AsQueryable();
        if (!(all && User.Identity?.IsAuthenticated == true)) query = query.Where(n => n.IsActive);
        var links = await query.OrderBy(n => n.SortOrder).ToListAsync();
        return Ok(links.Select(ToDto));
    }

    [Authorize]
    [HttpPost]
    public async Task<ActionResult<NavLinkDto>> Create(SaveNavLinkRequest request)
    {
        var link = MapToEntity(new NavLink(), request);
        _db.NavLinks.Add(link);
        await _db.SaveChangesAsync();
        return Ok(ToDto(link));
    }

    [Authorize]
    [HttpPost("{id:int}")]
    public async Task<ActionResult<NavLinkDto>> Update(int id, SaveNavLinkRequest request)
    {
        var link = await _db.NavLinks.FindAsync(id);
        if (link is null) return NotFound();
        MapToEntity(link, request);
        await _db.SaveChangesAsync();
        return Ok(ToDto(link));
    }

    [Authorize]
    [HttpPost("{id:int}/delete")]
    public async Task<IActionResult> Delete(int id)
    {
        var link = await _db.NavLinks.FindAsync(id);
        if (link is null) return NotFound();
        _db.NavLinks.Remove(link);
        await _db.SaveChangesAsync();
        return NoContent();
    }

    private static NavLink MapToEntity(NavLink n, SaveNavLinkRequest r)
    {
        n.Label = r.Label;
        n.Href = r.Href;
        n.ParentId = r.ParentId;
        n.SortOrder = r.SortOrder;
        n.ShowInNavbar = r.ShowInNavbar;
        n.ShowInFooter = r.ShowInFooter;
        n.FooterGroup = r.FooterGroup;
        n.IsActive = r.IsActive;
        n.CategoryMode = r.CategoryMode;
        return n;
    }

    private static NavLinkDto ToDto(NavLink n) => new(
        n.Id, n.Label, n.Href, n.ParentId, n.SortOrder, n.ShowInNavbar, n.ShowInFooter, n.FooterGroup, n.IsActive, n.CategoryMode);
}
