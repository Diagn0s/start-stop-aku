using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using StartStopAku.Domain.Entities;
using StartStopAku.Infrastructure.Persistence;

namespace StartStopAku.Api.Controllers;

public record MediaAssetDto(int Id, string FileName, string Url, string MimeType, long SizeBytes, DateTime UploadedAt);

[Authorize]
[ApiController]
[Route("api/media")]
public class MediaController : ControllerBase
{
    private static readonly HashSet<string> AllowedExtensions = new(StringComparer.OrdinalIgnoreCase)
    {
        ".jpg", ".jpeg", ".png", ".webp", ".gif", ".svg",
    };

    private const long MaxFileSizeBytes = 10 * 1024 * 1024;

    private readonly AppDbContext _db;
    private readonly IWebHostEnvironment _env;

    public MediaController(AppDbContext db, IWebHostEnvironment env)
    {
        _db = db;
        _env = env;
    }

    [AllowAnonymous]
    [HttpGet]
    public async Task<ActionResult<List<MediaAssetDto>>> GetAll()
    {
        var assets = await _db.MediaAssets.OrderByDescending(m => m.UploadedAt).ToListAsync();
        return Ok(assets.Select(ToDto));
    }

    [HttpPost("upload")]
    [RequestSizeLimit(MaxFileSizeBytes)]
    public async Task<ActionResult<MediaAssetDto>> Upload(IFormFile file)
    {
        if (file.Length == 0) return BadRequest(new { message = "Dosya boş." });
        if (file.Length > MaxFileSizeBytes) return BadRequest(new { message = "Dosya boyutu 10MB'ı geçemez." });

        var extension = Path.GetExtension(file.FileName);
        if (!AllowedExtensions.Contains(extension))
        {
            return BadRequest(new { message = "Sadece görsel dosyaları yüklenebilir (jpg, png, webp, gif, svg)." });
        }

        var webRoot = _env.WebRootPath ?? Path.Combine(_env.ContentRootPath, "wwwroot");
        var relativeFolder = Path.Combine("uploads", DateTime.UtcNow.ToString("yyyy"), DateTime.UtcNow.ToString("MM"));
        var absoluteFolder = Path.Combine(webRoot, relativeFolder);
        Directory.CreateDirectory(absoluteFolder);

        var baseFileName = SanitizeFileName(Path.GetFileNameWithoutExtension(file.FileName));
        if (string.IsNullOrWhiteSpace(baseFileName)) baseFileName = "dosya";

        var storedFileName = $"{baseFileName}{extension}";
        var suffix = 1;
        while (System.IO.File.Exists(Path.Combine(absoluteFolder, storedFileName)))
        {
            storedFileName = $"{baseFileName}-{suffix}{extension}";
            suffix++;
        }

        var absolutePath = Path.Combine(absoluteFolder, storedFileName);

        await using (var stream = System.IO.File.Create(absolutePath))
        {
            await file.CopyToAsync(stream);
        }

        var relativeUrl = "/" + Path.Combine(relativeFolder, storedFileName).Replace(Path.DirectorySeparatorChar, '/');

        var asset = new MediaAsset
        {
            FileName = file.FileName,
            Url = relativeUrl,
            MimeType = file.ContentType,
            SizeBytes = file.Length,
        };
        _db.MediaAssets.Add(asset);
        await _db.SaveChangesAsync();

        return Ok(ToDto(asset));
    }

    [HttpPost("{id:int}/delete")]
    public async Task<IActionResult> Delete(int id)
    {
        var asset = await _db.MediaAssets.FindAsync(id);
        if (asset is null) return NotFound();

        var webRoot = _env.WebRootPath ?? Path.Combine(_env.ContentRootPath, "wwwroot");
        var absolutePath = Path.Combine(webRoot, asset.Url.TrimStart('/').Replace('/', Path.DirectorySeparatorChar));
        if (System.IO.File.Exists(absolutePath))
        {
            System.IO.File.Delete(absolutePath);
        }

        _db.MediaAssets.Remove(asset);
        await _db.SaveChangesAsync();
        return NoContent();
    }

    private static string SanitizeFileName(string name)
    {
        var invalid = Path.GetInvalidFileNameChars();
        var cleaned = new string(name.Select(c => invalid.Contains(c) || c is ' ' or '.' ? '-' : c).ToArray());
        cleaned = System.Text.RegularExpressions.Regex.Replace(cleaned, "-{2,}", "-").Trim('-', '_');
        return cleaned;
    }

    private static MediaAssetDto ToDto(MediaAsset m) => new(m.Id, m.FileName, m.Url, m.MimeType, m.SizeBytes, m.UploadedAt);
}
