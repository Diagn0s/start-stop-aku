using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using StartStopAku.Domain.Entities;
using StartStopAku.Infrastructure.Persistence;

namespace StartStopAku.Api.Controllers;

public record PageSeoDto(int Id, string PageKey, string Label, string Path, string? MetaTitle, string? MetaDescription);

public record SavePageSeoRequest(string? MetaTitle, string? MetaDescription);

[ApiController]
[Route("api/page-seo")]
public class PageSeoController : ControllerBase
{
    private readonly AppDbContext _db;

    public PageSeoController(AppDbContext db)
    {
        _db = db;
    }

    [HttpGet]
    public async Task<ActionResult<List<PageSeoDto>>> GetAll()
    {
        var pages = await _db.PageSeos.OrderBy(p => p.Label).ToListAsync();
        return Ok(pages.Select(ToDto));
    }

    [HttpGet("{key}")]
    public async Task<ActionResult<PageSeoDto>> GetByKey(string key)
    {
        var page = await _db.PageSeos.FirstOrDefaultAsync(p => p.PageKey == key);
        if (page is null) return NotFound();
        return Ok(ToDto(page));
    }

    [Authorize]
    [HttpPost("{key}")]
    public async Task<ActionResult<PageSeoDto>> Update(string key, SavePageSeoRequest request)
    {
        var page = await _db.PageSeos.FirstOrDefaultAsync(p => p.PageKey == key);
        if (page is null) return NotFound();

        page.MetaTitle = request.MetaTitle;
        page.MetaDescription = request.MetaDescription;
        page.UpdatedAt = DateTime.UtcNow;
        await _db.SaveChangesAsync();
        return Ok(ToDto(page));
    }

    private static PageSeoDto ToDto(PageSeo p) => new(p.Id, p.PageKey, p.Label, p.Path, p.MetaTitle, p.MetaDescription);
}
