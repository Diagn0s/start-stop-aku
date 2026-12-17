using System.Text;
using System.Text.RegularExpressions;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using StartStopAku.Domain.Entities;
using StartStopAku.Infrastructure.Persistence;

namespace StartStopAku.Api.Controllers;

public record ProductDto(
    int Id,
    int ProductCategoryId,
    string CategorySlug,
    string Name,
    string Slug,
    string Brand,
    string Capacity,
    string? Cca,
    string? ImageUrl,
    string? TextColor,
    bool IsPopular,
    string Description,
    int SortOrder,
    bool IsActive,
    string? MetaTitle,
    string? MetaDescription,
    List<string> Features,
    List<string> Benefits);

public record SaveProductRequest(
    int ProductCategoryId,
    string Name,
    string? Slug,
    string Brand,
    string Capacity,
    string? Cca,
    string? ImageUrl,
    string? TextColor,
    bool IsPopular,
    string Description,
    int SortOrder,
    bool IsActive,
    string? MetaTitle,
    string? MetaDescription,
    List<string> Features,
    List<string> Benefits);

[ApiController]
[Route("api/products")]
public class ProductsController : ControllerBase
{
    private readonly AppDbContext _db;

    public ProductsController(AppDbContext db)
    {
        _db = db;
    }

    [HttpGet]
    public async Task<ActionResult<List<ProductDto>>> GetAll([FromQuery] string? category, [FromQuery] bool all = false)
    {
        var query = _db.Products
            .Include(p => p.ProductCategory)
            .Include(p => p.DetailItems)
            .AsQueryable();

        if (!(all && User.Identity?.IsAuthenticated == true))
        {
            query = query.Where(p => p.IsActive);
        }

        if (!string.IsNullOrWhiteSpace(category))
        {
            query = query.Where(p => p.ProductCategory.Slug == category);
        }

        var products = await query.OrderBy(p => p.SortOrder).ToListAsync();
        return Ok(products.Select(ToDto));
    }

    [HttpGet("{category}/{slug}")]
    public async Task<ActionResult<ProductDto>> GetBySlug(string category, string slug)
    {
        var product = await _db.Products
            .Include(p => p.ProductCategory)
            .Include(p => p.DetailItems)
            .FirstOrDefaultAsync(p => p.Slug == slug && p.ProductCategory.Slug == category);
        if (product is null) return NotFound();
        return Ok(ToDto(product));
    }

    [Authorize]
    [HttpPost]
    public async Task<ActionResult<ProductDto>> Create(SaveProductRequest request)
    {
        var slug = await GenerateSlugAsync(request.Slug, request.Name);
        var product = MapToNewEntity(request, slug);
        _db.Products.Add(product);
        await _db.SaveChangesAsync();
        await _db.Entry(product).Reference(p => p.ProductCategory).LoadAsync();
        return CreatedAtAction(nameof(GetBySlug), new { category = product.ProductCategory.Slug, slug = product.Slug }, ToDto(product));
    }

    [Authorize]
    [HttpPost("{id:int}")]
    public async Task<ActionResult<ProductDto>> Update(int id, SaveProductRequest request)
    {
        var product = await _db.Products
            .Include(p => p.ProductCategory)
            .Include(p => p.DetailItems)
            .FirstOrDefaultAsync(p => p.Id == id);
        if (product is null) return NotFound();

        product.ProductCategoryId = request.ProductCategoryId;
        product.Name = request.Name;
        product.Slug = await GenerateSlugAsync(request.Slug, request.Name, excludeId: id);
        product.Brand = request.Brand;
        product.Capacity = request.Capacity;
        product.Cca = request.Cca;
        product.ImageUrl = request.ImageUrl;
        product.TextColor = request.TextColor;
        product.IsPopular = request.IsPopular;
        product.Description = request.Description;
        product.SortOrder = request.SortOrder;
        product.IsActive = request.IsActive;
        product.MetaTitle = request.MetaTitle;
        product.MetaDescription = request.MetaDescription;
        product.UpdatedAt = DateTime.UtcNow;

        _db.ProductDetailItems.RemoveRange(product.DetailItems);
        product.DetailItems = BuildDetailItems(request.Features, request.Benefits);

        await _db.SaveChangesAsync();
        await _db.Entry(product).Reference(p => p.ProductCategory).LoadAsync();
        return Ok(ToDto(product));
    }

    [Authorize]
    [HttpPost("{id:int}/delete")]
    public async Task<IActionResult> Delete(int id)
    {
        var product = await _db.Products.FindAsync(id);
        if (product is null) return NotFound();
        _db.Products.Remove(product);
        await _db.SaveChangesAsync();
        return NoContent();
    }

    private static Product MapToNewEntity(SaveProductRequest request, string slug) => new()
    {
        ProductCategoryId = request.ProductCategoryId,
        Name = request.Name,
        Slug = slug,
        Brand = request.Brand,
        Capacity = request.Capacity,
        Cca = request.Cca,
        ImageUrl = request.ImageUrl,
        TextColor = request.TextColor,
        IsPopular = request.IsPopular,
        Description = request.Description,
        SortOrder = request.SortOrder,
        IsActive = request.IsActive,
        MetaTitle = request.MetaTitle,
        MetaDescription = request.MetaDescription,
        DetailItems = BuildDetailItems(request.Features, request.Benefits),
    };

    private static readonly Dictionary<char, char> TurkishCharMap = new()
    {
        ['ı'] = 'i', ['İ'] = 'i', ['ş'] = 's', ['Ş'] = 's',
        ['ğ'] = 'g', ['Ğ'] = 'g', ['ü'] = 'u', ['Ü'] = 'u',
        ['ö'] = 'o', ['Ö'] = 'o', ['ç'] = 'c', ['Ç'] = 'c',
    };

    private static string Slugify(string input)
    {
        if (string.IsNullOrWhiteSpace(input)) return string.Empty;

        var sb = new StringBuilder(input.Length);
        foreach (var ch in input)
        {
            sb.Append(TurkishCharMap.TryGetValue(ch, out var replacement) ? replacement : ch);
        }

        var slug = sb.ToString().ToLowerInvariant();
        slug = Regex.Replace(slug, "[^a-z0-9]+", "-");
        return slug.Trim('-');
    }

    // Generates a URL-safe slug from the requested value (or the product name when left
    // blank) and appends the next free numeric suffix on collision, so admins no longer
    // have to hand-pick a unique slug for near-duplicate product names.
    private async Task<string> GenerateSlugAsync(string? requestedSlug, string name, int? excludeId = null)
    {
        var baseSlug = Slugify(string.IsNullOrWhiteSpace(requestedSlug) ? name : requestedSlug);
        if (string.IsNullOrWhiteSpace(baseSlug)) baseSlug = "urun";

        var candidates = await _db.Products
            .Where(p => excludeId == null || p.Id != excludeId)
            .Where(p => p.Slug == baseSlug || p.Slug.StartsWith(baseSlug + "-"))
            .Select(p => p.Slug)
            .ToListAsync();

        if (candidates.Count == 0) return baseSlug;

        var suffixPattern = new Regex($"^{Regex.Escape(baseSlug)}-(\\d+)$");
        var maxSuffix = 1;
        foreach (var candidate in candidates)
        {
            var match = suffixPattern.Match(candidate);
            if (match.Success && int.TryParse(match.Groups[1].Value, out var n))
            {
                maxSuffix = Math.Max(maxSuffix, n);
            }
        }

        return $"{baseSlug}-{maxSuffix + 1}";
    }

    private static List<ProductDetailItem> BuildDetailItems(List<string> features, List<string> benefits)
    {
        var items = new List<ProductDetailItem>();
        items.AddRange(features.Select((f, i) => new ProductDetailItem { Type = ProductDetailItemType.Feature, Text = f, SortOrder = i }));
        items.AddRange(benefits.Select((b, i) => new ProductDetailItem { Type = ProductDetailItemType.Benefit, Text = b, SortOrder = i }));
        return items;
    }

    private static ProductDto ToDto(Product p) => new(
        p.Id,
        p.ProductCategoryId,
        p.ProductCategory.Slug,
        p.Name,
        p.Slug,
        p.Brand,
        p.Capacity,
        p.Cca,
        p.ImageUrl,
        p.TextColor,
        p.IsPopular,
        p.Description,
        p.SortOrder,
        p.IsActive,
        p.MetaTitle,
        p.MetaDescription,
        p.DetailItems.Where(i => i.Type == ProductDetailItemType.Feature).OrderBy(i => i.SortOrder).Select(i => i.Text).ToList(),
        p.DetailItems.Where(i => i.Type == ProductDetailItemType.Benefit).OrderBy(i => i.SortOrder).Select(i => i.Text).ToList());
}
