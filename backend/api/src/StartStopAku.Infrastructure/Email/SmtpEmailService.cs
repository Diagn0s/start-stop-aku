using System.Net;
using System.Net.Mail;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;
using StartStopAku.Application.Email;
using StartStopAku.Infrastructure.Persistence;

namespace StartStopAku.Infrastructure.Email;

public class SmtpEmailService : IEmailService
{
    private readonly AppDbContext _db;
    private readonly ILogger<SmtpEmailService> _logger;

    public SmtpEmailService(AppDbContext db, ILogger<SmtpEmailService> logger)
    {
        _db = db;
        _logger = logger;
    }

    public async Task SendContactNotificationAsync(string name, string phone, string email, string subject, string message, CancellationToken ct = default)
    {
        var settings = await _db.SiteSettings.AsNoTracking().FirstOrDefaultAsync(ct);
        if (settings is null || !settings.SmtpEnabled)
        {
            return;
        }

        if (string.IsNullOrWhiteSpace(settings.SmtpHost) || string.IsNullOrWhiteSpace(settings.SmtpRecipientEmail))
        {
            _logger.LogWarning("SMTP host veya alıcı adresi tanımlı olmadığı için bildirim e-postası gönderilemedi.");
            return;
        }

        try
        {
            var senderEmail = string.IsNullOrWhiteSpace(settings.SmtpSenderEmail)
                ? (settings.SmtpUsername ?? "no-reply@startstopaku.com")
                : settings.SmtpSenderEmail;
            var senderName = string.IsNullOrWhiteSpace(settings.SmtpSenderName) ? "Start Stop Akü" : settings.SmtpSenderName;

            using var mail = new MailMessage
            {
                From = new MailAddress(senderEmail, senderName),
                Subject = $"Yeni İletişim Formu Mesajı: {subject}",
                Body = $"İsim: {name}\nTelefon: {phone}\nE-posta: {email}\nKonu: {subject}\n\nMesaj:\n{message}",
                IsBodyHtml = false,
            };
            mail.To.Add(settings.SmtpRecipientEmail);

            if (!string.IsNullOrWhiteSpace(email))
            {
                try
                {
                    mail.ReplyToList.Add(new MailAddress(email));
                }
                catch (FormatException)
                {
                    // Ziyaretçinin girdiği e-posta geçerli bir adres değil; bildirim yine de gönderilsin.
                }
            }

            using var client = new SmtpClient(settings.SmtpHost, settings.SmtpPort ?? 587)
            {
                EnableSsl = settings.SmtpUseSsl,
                Credentials = string.IsNullOrWhiteSpace(settings.SmtpUsername)
                    ? null
                    : new NetworkCredential(settings.SmtpUsername, settings.SmtpPassword),
            };

            await client.SendMailAsync(mail, ct);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "İletişim formu bildirim e-postası gönderilemedi.");
        }
    }
}
