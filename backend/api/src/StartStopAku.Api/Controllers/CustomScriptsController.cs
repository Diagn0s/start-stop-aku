using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using StartStopAku.Domain.Entities;
using StartStopAku.Infrastructure.Persistence;

namespace StartStopAku.Api.Controllers;

public record CustomScriptDto(int Id, string Name, string Code, string Placement, int SortOrder, bool IsActive);

public record SaveCustomScriptRequest(string Name, string Code, string Placement, int SortOrder, bool IsActive);

[ApiController]
[Route("api/custom-scripts")]
public class CustomScriptsController : ControllerBase
{
    private readonly AppDbContext _db;

    public CustomScriptsController(AppDbContext db)
    {
        _db = db;
    }

    [HttpGet]
    public async Task<ActionResult<List<CustomScriptDto>>> GetAll([FromQuery] bool all = false)
    {
        var query = _db.CustomScripts.AsQueryable();
        if (!(all && User.Identity?.IsAuthenticated == true)) query = query.Where(s => s.IsActive);
        var scripts = await query.OrderBy(s => s.SortOrder).ToListAsync();
        return Ok(scripts.Select(ToDto));
    }

    [Authorize]
    [HttpPost]
    public async Task<ActionResult<CustomScriptDto>> Create(SaveCustomScriptRequest request)
    {
        if (!Enum.TryParse<ScriptPlacement>(request.Placement, out var placement))
        {
            return BadRequest(new { message = "Geçersiz konum. 'Head' veya 'Body' olmalıdır." });
        }

        var script = MapToEntity(new CustomScript(), request, placement);
        _db.CustomScripts.Add(script);
        await _db.SaveChangesAsync();
        return Ok(ToDto(script));
    }

    [Authorize]
    [HttpPost("{id:int}")]
    public async Task<ActionResult<CustomScriptDto>> Update(int id, SaveCustomScriptRequest request)
    {
        if (!Enum.TryParse<ScriptPlacement>(request.Placement, out var placement))
        {
            return BadRequest(new { message = "Geçersiz konum. 'Head' veya 'Body' olmalıdır." });
        }

        var script = await _db.CustomScripts.FindAsync(id);
        if (script is null) return NotFound();
        MapToEntity(script, request, placement);
        await _db.SaveChangesAsync();
        return Ok(ToDto(script));
    }

    [Authorize]
    [HttpPost("{id:int}/delete")]
    public async Task<IActionResult> Delete(int id)
    {
        var script = await _db.CustomScripts.FindAsync(id);
        if (script is null) return NotFound();
        _db.CustomScripts.Remove(script);
        await _db.SaveChangesAsync();
        return NoContent();
    }

    private static CustomScript MapToEntity(CustomScript s, SaveCustomScriptRequest r, ScriptPlacement placement)
    {
        s.Name = r.Name;
        s.Code = r.Code;
        s.Placement = placement;
        s.SortOrder = r.SortOrder;
        s.IsActive = r.IsActive;
        return s;
    }

    private static CustomScriptDto ToDto(CustomScript s) => new(s.Id, s.Name, s.Code, s.Placement.ToString(), s.SortOrder, s.IsActive);
}
