using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using StartStopAku.Domain.Entities;
using StartStopAku.Infrastructure.Persistence;

namespace StartStopAku.Api.Controllers;

public record FaqDto(int Id, string Question, string Answer, int SortOrder, bool IsActive);

public record SaveFaqRequest(string Question, string Answer, int SortOrder, bool IsActive);

[ApiController]
[Route("api/faqs")]
public class FaqsController : ControllerBase
{
    private readonly AppDbContext _db;

    public FaqsController(AppDbContext db)
    {
        _db = db;
    }

    [HttpGet]
    public async Task<ActionResult<List<FaqDto>>> GetAll([FromQuery] bool all = false)
    {
        var query = _db.Faqs.AsQueryable();
        if (!(all && User.Identity?.IsAuthenticated == true)) query = query.Where(f => f.IsActive);
        var faqs = await query.OrderBy(f => f.SortOrder).ToListAsync();
        return Ok(faqs.Select(ToDto));
    }

    [Authorize]
    [HttpPost]
    public async Task<ActionResult<FaqDto>> Create(SaveFaqRequest request)
    {
        var faq = new Faq { Question = request.Question, Answer = request.Answer, SortOrder = request.SortOrder, IsActive = request.IsActive };
        _db.Faqs.Add(faq);
        await _db.SaveChangesAsync();
        return Ok(ToDto(faq));
    }

    [Authorize]
    [HttpPost("{id:int}")]
    public async Task<ActionResult<FaqDto>> Update(int id, SaveFaqRequest request)
    {
        var faq = await _db.Faqs.FindAsync(id);
        if (faq is null) return NotFound();
        faq.Question = request.Question;
        faq.Answer = request.Answer;
        faq.SortOrder = request.SortOrder;
        faq.IsActive = request.IsActive;
        await _db.SaveChangesAsync();
        return Ok(ToDto(faq));
    }

    [Authorize]
    [HttpPost("{id:int}/delete")]
    public async Task<IActionResult> Delete(int id)
    {
        var faq = await _db.Faqs.FindAsync(id);
        if (faq is null) return NotFound();
        _db.Faqs.Remove(faq);
        await _db.SaveChangesAsync();
        return NoContent();
    }

    private static FaqDto ToDto(Faq f) => new(f.Id, f.Question, f.Answer, f.SortOrder, f.IsActive);
}
