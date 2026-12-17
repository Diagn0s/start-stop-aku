using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using StartStopAku.Domain.Entities;
using StartStopAku.Infrastructure.Persistence;

namespace StartStopAku.Api.Controllers;

public record StaticPageDto(int Id, string Slug, string Title, string ContentHtml, string? MetaTitle, string? MetaDescription, DateTime UpdatedAt);

public record SaveStaticPageRequest(string Title, string ContentHtml, string? MetaTitle, string? MetaDescription);

[ApiController]
[Route("api/static-pages")]
public class StaticPagesController : ControllerBase
{
    private readonly AppDbContext _db;

    public StaticPagesController(AppDbContext db)
    {
        _db = db;
    }

    [HttpGet]
    public async Task<ActionResult<List<StaticPageDto>>> GetAll()
    {
        var pages = await _db.StaticPages.OrderBy(p => p.Slug).ToListAsync();
        return Ok(pages.Select(ToDto));
    }

    [HttpGet("{slug}")]
    public async Task<ActionResult<StaticPageDto>> GetBySlug(string slug)
    {
        var page = await _db.StaticPages.FirstOrDefaultAsync(p => p.Slug == slug);
        if (page is null) return NotFound();
        return Ok(ToDto(page));
    }

    [Authorize]
    [HttpPost("{slug}")]
    public async Task<ActionResult<StaticPageDto>> Upsert(string slug, SaveStaticPageRequest request)
    {
        var page = await _db.StaticPages.FirstOrDefaultAsync(p => p.Slug == slug);
        if (page is null)
        {
            page = new StaticPage { Slug = slug };
            _db.StaticPages.Add(page);
        }
        page.Title = request.Title;
        page.ContentHtml = request.ContentHtml;
        page.MetaTitle = request.MetaTitle;
        page.MetaDescription = request.MetaDescription;
        page.UpdatedAt = DateTime.UtcNow;
        await _db.SaveChangesAsync();
        return Ok(ToDto(page));
    }

    private static StaticPageDto ToDto(StaticPage p) => new(p.Id, p.Slug, p.Title, p.ContentHtml, p.MetaTitle, p.MetaDescription, p.UpdatedAt);
}
