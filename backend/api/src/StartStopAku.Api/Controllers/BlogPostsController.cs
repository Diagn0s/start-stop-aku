using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using StartStopAku.Domain.Entities;
using StartStopAku.Infrastructure.Persistence;

namespace StartStopAku.Api.Controllers;

public record BlogPostDto(
    int Id,
    string Title,
    string Slug,
    string Excerpt,
    string ContentHtml,
    string? CoverImageUrl,
    string Gradient,
    string Tag,
    string Author,
    int ReadMinutes,
    DateTime PublishedAt,
    bool IsPublished,
    string? MetaTitle,
    string? MetaDescription);

public record SaveBlogPostRequest(
    string Title,
    string Slug,
    string Excerpt,
    string ContentHtml,
    string? CoverImageUrl,
    string Gradient,
    string Tag,
    string Author,
    int ReadMinutes,
    DateTime PublishedAt,
    bool IsPublished,
    string? MetaTitle,
    string? MetaDescription);

[ApiController]
[Route("api/blog-posts")]
public class BlogPostsController : ControllerBase
{
    private readonly AppDbContext _db;

    public BlogPostsController(AppDbContext db)
    {
        _db = db;
    }

    [HttpGet]
    public async Task<ActionResult<List<BlogPostDto>>> GetAll([FromQuery] bool all = false, [FromQuery] int? take = null)
    {
        var query = _db.BlogPosts.AsQueryable();
        if (!(all && User.Identity?.IsAuthenticated == true))
        {
            query = query.Where(p => p.IsPublished);
        }

        query = query.OrderByDescending(p => p.PublishedAt);
        if (take is > 0) query = query.Take(take.Value);

        var posts = await query.ToListAsync();
        return Ok(posts.Select(ToDto));
    }

    [HttpGet("{slug}")]
    public async Task<ActionResult<BlogPostDto>> GetBySlug(string slug)
    {
        var post = await _db.BlogPosts.FirstOrDefaultAsync(p => p.Slug == slug);
        if (post is null) return NotFound();
        return Ok(ToDto(post));
    }

    [Authorize]
    [HttpPost]
    public async Task<ActionResult<BlogPostDto>> Create(SaveBlogPostRequest request)
    {
        var post = new BlogPost
        {
            Title = request.Title,
            Slug = request.Slug,
            Excerpt = request.Excerpt,
            ContentHtml = request.ContentHtml,
            CoverImageUrl = request.CoverImageUrl,
            Gradient = request.Gradient,
            Tag = request.Tag,
            Author = request.Author,
            ReadMinutes = request.ReadMinutes,
            PublishedAt = request.PublishedAt,
            IsPublished = request.IsPublished,
            MetaTitle = request.MetaTitle,
            MetaDescription = request.MetaDescription,
        };
        _db.BlogPosts.Add(post);
        await _db.SaveChangesAsync();
        return CreatedAtAction(nameof(GetBySlug), new { slug = post.Slug }, ToDto(post));
    }

    [Authorize]
    [HttpPost("{id:int}")]
    public async Task<ActionResult<BlogPostDto>> Update(int id, SaveBlogPostRequest request)
    {
        var post = await _db.BlogPosts.FindAsync(id);
        if (post is null) return NotFound();

        post.Title = request.Title;
        post.Slug = request.Slug;
        post.Excerpt = request.Excerpt;
        post.ContentHtml = request.ContentHtml;
        post.CoverImageUrl = request.CoverImageUrl;
        post.Gradient = request.Gradient;
        post.Tag = request.Tag;
        post.Author = request.Author;
        post.ReadMinutes = request.ReadMinutes;
        post.PublishedAt = request.PublishedAt;
        post.IsPublished = request.IsPublished;
        post.MetaTitle = request.MetaTitle;
        post.MetaDescription = request.MetaDescription;
        post.UpdatedAt = DateTime.UtcNow;

        await _db.SaveChangesAsync();
        return Ok(ToDto(post));
    }

    [Authorize]
    [HttpPost("{id:int}/delete")]
    public async Task<IActionResult> Delete(int id)
    {
        var post = await _db.BlogPosts.FindAsync(id);
        if (post is null) return NotFound();
        _db.BlogPosts.Remove(post);
        await _db.SaveChangesAsync();
        return NoContent();
    }

    private static BlogPostDto ToDto(BlogPost p) => new(
        p.Id, p.Title, p.Slug, p.Excerpt, p.ContentHtml, p.CoverImageUrl, p.Gradient, p.Tag,
        p.Author, p.ReadMinutes, p.PublishedAt, p.IsPublished, p.MetaTitle, p.MetaDescription);
}
