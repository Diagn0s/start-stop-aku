using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using StartStopAku.Domain.Entities;
using StartStopAku.Infrastructure.Persistence;

namespace StartStopAku.Api.Controllers;

public record ProductCategoryDto(
    int Id,
    string Name,
    string Slug,
    string Description,
    string Icon,
    string Gradient,
    string? ImageUrl,
    int SortOrder,
    bool IsActive,
    string? MetaTitle,
    string? MetaDescription,
    List<string> Features,
    int? ParentCategoryId,
    string? ParentCategoryName);

public record SaveProductCategoryRequest(
    string Name,
    string Slug,
    string Description,
    string Icon,
    string Gradient,
    string? ImageUrl,
    int SortOrder,
    bool IsActive,
    string? MetaTitle,
    string? MetaDescription,
    List<string> Features,
    int? ParentCategoryId);

[ApiController]
[Route("api/product-categories")]
public class ProductCategoriesController : ControllerBase
{
    private readonly AppDbContext _db;

    public ProductCategoriesController(AppDbContext db)
    {
        _db = db;
    }

    [HttpGet]
    public async Task<ActionResult<List<ProductCategoryDto>>> GetAll([FromQuery] bool all = false)
    {
        var query = _db.ProductCategories.Include(c => c.Features).Include(c => c.ParentCategory).AsQueryable();
        if (!(all && User.Identity?.IsAuthenticated == true))
        {
            query = query.Where(c => c.IsActive);
        }

        var categories = await query.OrderBy(c => c.SortOrder).ToListAsync();
        return Ok(categories.Select(ToDto));
    }

    [HttpGet("{slug}")]
    public async Task<ActionResult<ProductCategoryDto>> GetBySlug(string slug)
    {
        var category = await _db.ProductCategories.Include(c => c.Features).Include(c => c.ParentCategory)
            .FirstOrDefaultAsync(c => c.Slug == slug);
        if (category is null) return NotFound();
        return Ok(ToDto(category));
    }

    [Authorize]
    [HttpPost]
    public async Task<ActionResult<ProductCategoryDto>> Create(SaveProductCategoryRequest request)
    {
        if (request.ParentCategoryId is not null && !await _db.ProductCategories.AnyAsync(c => c.Id == request.ParentCategoryId))
        {
            return BadRequest(new { message = "Üst kategori bulunamadı." });
        }

        var category = new ProductCategory
        {
            Name = request.Name,
            Slug = request.Slug,
            Description = request.Description,
            Icon = request.Icon,
            Gradient = request.Gradient,
            ImageUrl = request.ImageUrl,
            SortOrder = request.SortOrder,
            IsActive = request.IsActive,
            MetaTitle = request.MetaTitle,
            MetaDescription = request.MetaDescription,
            ParentCategoryId = request.ParentCategoryId,
            Features = request.Features.Select((f, i) => new ProductCategoryFeature { Text = f, SortOrder = i }).ToList(),
        };
        _db.ProductCategories.Add(category);
        await _db.SaveChangesAsync();
        return CreatedAtAction(nameof(GetBySlug), new { slug = category.Slug }, ToDto(category));
    }

    [Authorize]
    [HttpPost("{id:int}")]
    public async Task<ActionResult<ProductCategoryDto>> Update(int id, SaveProductCategoryRequest request)
    {
        var category = await _db.ProductCategories.Include(c => c.Features).FirstOrDefaultAsync(c => c.Id == id);
        if (category is null) return NotFound();

        if (request.ParentCategoryId is not null)
        {
            if (request.ParentCategoryId == id)
            {
                return BadRequest(new { message = "Bir kategori kendi üst kategorisi olamaz." });
            }

            if (!await IsValidParentAsync(id, request.ParentCategoryId.Value))
            {
                return BadRequest(new { message = "Geçersiz üst kategori (döngüsel bağlantı oluşturur)." });
            }
        }

        category.Name = request.Name;
        category.Slug = request.Slug;
        category.Description = request.Description;
        category.Icon = request.Icon;
        category.Gradient = request.Gradient;
        category.ImageUrl = request.ImageUrl;
        category.SortOrder = request.SortOrder;
        category.IsActive = request.IsActive;
        category.MetaTitle = request.MetaTitle;
        category.MetaDescription = request.MetaDescription;
        category.ParentCategoryId = request.ParentCategoryId;
        category.UpdatedAt = DateTime.UtcNow;

        _db.ProductCategoryFeatures.RemoveRange(category.Features);
        category.Features = request.Features.Select((f, i) => new ProductCategoryFeature { Text = f, SortOrder = i, ProductCategoryId = category.Id }).ToList();

        await _db.SaveChangesAsync();
        return Ok(ToDto(category));
    }

    [Authorize]
    [HttpPost("{id:int}/delete")]
    public async Task<IActionResult> Delete(int id)
    {
        var category = await _db.ProductCategories.FindAsync(id);
        if (category is null) return NotFound();

        if (await _db.ProductCategories.AnyAsync(c => c.ParentCategoryId == id))
        {
            return BadRequest(new { message = "Alt kategorileri olan bir kategori silinemez. Önce alt kategorileri silin veya taşıyın." });
        }

        if (await _db.Products.AnyAsync(p => p.ProductCategoryId == id))
        {
            return BadRequest(new { message = "Bu kategoriye bağlı ürünler var. Önce ürünleri silin veya başka kategoriye taşıyın." });
        }

        _db.ProductCategories.Remove(category);
        await _db.SaveChangesAsync();
        return NoContent();
    }

    private async Task<bool> IsValidParentAsync(int categoryId, int candidateParentId)
    {
        var currentId = (int?)candidateParentId;
        while (currentId is not null)
        {
            if (currentId == categoryId) return false;
            currentId = await _db.ProductCategories.Where(c => c.Id == currentId).Select(c => c.ParentCategoryId).FirstOrDefaultAsync();
        }
        return true;
    }

    private static ProductCategoryDto ToDto(ProductCategory c) => new(
        c.Id, c.Name, c.Slug, c.Description, c.Icon, c.Gradient, c.ImageUrl, c.SortOrder, c.IsActive, c.MetaTitle, c.MetaDescription,
        c.Features.OrderBy(f => f.SortOrder).Select(f => f.Text).ToList(),
        c.ParentCategoryId, c.ParentCategory?.Name);
}
