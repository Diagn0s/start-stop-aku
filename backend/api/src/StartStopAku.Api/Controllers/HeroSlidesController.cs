using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using StartStopAku.Domain.Entities;
using StartStopAku.Infrastructure.Persistence;

namespace StartStopAku.Api.Controllers;

public record HeroSlideDto(int Id, string Title, string Subtitle, string Description, string Gradient, string ImageUrl, int SortOrder, bool IsActive);

public record SaveHeroSlideRequest(string Title, string Subtitle, string Description, string Gradient, string ImageUrl, int SortOrder, bool IsActive);

[ApiController]
[Route("api/hero-slides")]
public class HeroSlidesController : ControllerBase
{
    private readonly AppDbContext _db;

    public HeroSlidesController(AppDbContext db)
    {
        _db = db;
    }

    [HttpGet]
    public async Task<ActionResult<List<HeroSlideDto>>> GetAll([FromQuery] bool all = false)
    {
        var query = _db.HeroSlides.AsQueryable();
        if (!(all && User.Identity?.IsAuthenticated == true)) query = query.Where(s => s.IsActive);
        var slides = await query.OrderBy(s => s.SortOrder).ToListAsync();
        return Ok(slides.Select(ToDto));
    }

    [Authorize]
    [HttpPost]
    public async Task<ActionResult<HeroSlideDto>> Create(SaveHeroSlideRequest request)
    {
        var slide = MapToEntity(new HeroSlide(), request);
        _db.HeroSlides.Add(slide);
        await _db.SaveChangesAsync();
        return Ok(ToDto(slide));
    }

    [Authorize]
    [HttpPost("{id:int}")]
    public async Task<ActionResult<HeroSlideDto>> Update(int id, SaveHeroSlideRequest request)
    {
        var slide = await _db.HeroSlides.FindAsync(id);
        if (slide is null) return NotFound();
        MapToEntity(slide, request);
        await _db.SaveChangesAsync();
        return Ok(ToDto(slide));
    }

    [Authorize]
    [HttpPost("{id:int}/delete")]
    public async Task<IActionResult> Delete(int id)
    {
        var slide = await _db.HeroSlides.FindAsync(id);
        if (slide is null) return NotFound();
        _db.HeroSlides.Remove(slide);
        await _db.SaveChangesAsync();
        return NoContent();
    }

    private static HeroSlide MapToEntity(HeroSlide s, SaveHeroSlideRequest r)
    {
        s.Title = r.Title;
        s.Subtitle = r.Subtitle;
        s.Description = r.Description;
        s.Gradient = r.Gradient;
        s.ImageUrl = r.ImageUrl;
        s.SortOrder = r.SortOrder;
        s.IsActive = r.IsActive;
        return s;
    }

    private static HeroSlideDto ToDto(HeroSlide s) => new(s.Id, s.Title, s.Subtitle, s.Description, s.Gradient, s.ImageUrl, s.SortOrder, s.IsActive);
}
