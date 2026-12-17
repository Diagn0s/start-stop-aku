using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using StartStopAku.Application.Email;
using StartStopAku.Domain.Entities;
using StartStopAku.Infrastructure.Persistence;

namespace StartStopAku.Api.Controllers;

public record ContactMessageDto(int Id, string Name, string Phone, string Email, string Subject, string Message, DateTime CreatedAt, bool IsRead);

public record CreateContactMessageRequest(string Name, string Phone, string Email, string Subject, string Message);

[ApiController]
[Route("api/contact-messages")]
public class ContactMessagesController : ControllerBase
{
    private readonly AppDbContext _db;
    private readonly IEmailService _emailService;

    public ContactMessagesController(AppDbContext db, IEmailService emailService)
    {
        _db = db;
        _emailService = emailService;
    }

    [HttpPost]
    public async Task<ActionResult<ContactMessageDto>> Create(CreateContactMessageRequest request)
    {
        var message = new ContactMessage
        {
            Name = request.Name,
            Phone = request.Phone,
            Email = request.Email,
            Subject = request.Subject,
            Message = request.Message,
        };
        _db.ContactMessages.Add(message);
        await _db.SaveChangesAsync();

        await _emailService.SendContactNotificationAsync(request.Name, request.Phone, request.Email, request.Subject, request.Message);

        return Ok(ToDto(message));
    }

    [Authorize]
    [HttpGet]
    public async Task<ActionResult<List<ContactMessageDto>>> GetAll()
    {
        var messages = await _db.ContactMessages.OrderByDescending(m => m.CreatedAt).ToListAsync();
        return Ok(messages.Select(ToDto));
    }

    [Authorize]
    [HttpPatch("{id:int}/read")]
    public async Task<IActionResult> MarkRead(int id, [FromQuery] bool isRead = true)
    {
        var message = await _db.ContactMessages.FindAsync(id);
        if (message is null) return NotFound();
        message.IsRead = isRead;
        await _db.SaveChangesAsync();
        return NoContent();
    }

    [Authorize]
    [HttpPost("{id:int}/delete")]
    public async Task<IActionResult> Delete(int id)
    {
        var message = await _db.ContactMessages.FindAsync(id);
        if (message is null) return NotFound();
        _db.ContactMessages.Remove(message);
        await _db.SaveChangesAsync();
        return NoContent();
    }

    private static ContactMessageDto ToDto(ContactMessage m) => new(m.Id, m.Name, m.Phone, m.Email, m.Subject, m.Message, m.CreatedAt, m.IsRead);
}
