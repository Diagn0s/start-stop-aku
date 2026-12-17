using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using StartStopAku.Domain.Entities;
using StartStopAku.Infrastructure.Persistence;

namespace StartStopAku.Api.Controllers;

public record SocialLinkDto(int Id, string Platform, string Url, string Icon, int SortOrder, bool IsActive);

public record SaveSocialLinkRequest(string Platform, string Url, string Icon, int SortOrder, bool IsActive);

[ApiController]
[Route("api/social-links")]
public class SocialLinksController : ControllerBase
{
    private readonly AppDbContext _db;

    public SocialLinksController(AppDbContext db)
    {
        _db = db;
    }

    [HttpGet]
    public async Task<ActionResult<List<SocialLinkDto>>> GetAll([FromQuery] bool all = false)
    {
        var query = _db.SocialLinks.AsQueryable();
        if (!(all && User.Identity?.IsAuthenticated == true)) query = query.Where(s => s.IsActive);
        var links = await query.OrderBy(s => s.SortOrder).ToListAsync();
        return Ok(links.Select(ToDto));
    }

    [Authorize]
    [HttpPost]
    public async Task<ActionResult<SocialLinkDto>> Create(SaveSocialLinkRequest request)
    {
        var link = MapToEntity(new SocialLink(), request);
        _db.SocialLinks.Add(link);
        await _db.SaveChangesAsync();
        return Ok(ToDto(link));
    }

    [Authorize]
    [HttpPost("{id:int}")]
    public async Task<ActionResult<SocialLinkDto>> Update(int id, SaveSocialLinkRequest request)
    {
        var link = await _db.SocialLinks.FindAsync(id);
        if (link is null) return NotFound();
        MapToEntity(link, request);
        await _db.SaveChangesAsync();
        return Ok(ToDto(link));
    }

    [Authorize]
    [HttpPost("{id:int}/delete")]
    public async Task<IActionResult> Delete(int id)
    {
        var link = await _db.SocialLinks.FindAsync(id);
        if (link is null) return NotFound();
        _db.SocialLinks.Remove(link);
        await _db.SaveChangesAsync();
        return NoContent();
    }

    private static SocialLink MapToEntity(SocialLink s, SaveSocialLinkRequest r)
    {
        s.Platform = r.Platform;
        s.Url = r.Url;
        s.Icon = r.Icon;
        s.SortOrder = r.SortOrder;
        s.IsActive = r.IsActive;
        return s;
    }

    private static SocialLinkDto ToDto(SocialLink s) => new(s.Id, s.Platform, s.Url, s.Icon, s.SortOrder, s.IsActive);
}
