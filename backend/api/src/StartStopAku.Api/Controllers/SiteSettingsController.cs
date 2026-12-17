using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using StartStopAku.Domain.Entities;
using StartStopAku.Infrastructure.Persistence;

namespace StartStopAku.Api.Controllers;

public record SiteSettingsDto(
    int Id, string Phone, string WhatsApp, string Email, string Address,
    string ExperienceYearsLabel, string CustomerCountLabel, string WorkingHoursLabel,
    string AboutText, string Vision, string Mission,
    string MetaTitle, string MetaDescription, string MetaKeywords,
    string AboutSectionTitle, string? AboutSectionImageUrl,
    string FeaturesSectionTitle, string FeaturesSectionDescription,
    string CtaTitle, string CtaDescription,
    string? GoogleMapsEmbedUrl);

public record SiteSettingsAdminDto(
    int Id, string Phone, string WhatsApp, string Email, string Address,
    string ExperienceYearsLabel, string CustomerCountLabel, string WorkingHoursLabel,
    string AboutText, string Vision, string Mission,
    string MetaTitle, string MetaDescription, string MetaKeywords,
    string AboutSectionTitle, string? AboutSectionImageUrl,
    string FeaturesSectionTitle, string FeaturesSectionDescription,
    string CtaTitle, string CtaDescription,
    string? GoogleMapsEmbedUrl,
    bool SmtpEnabled, string? SmtpHost, int? SmtpPort, string? SmtpUsername, string? SmtpPassword,
    bool SmtpUseSsl, string? SmtpSenderEmail, string? SmtpSenderName, string? SmtpRecipientEmail);

public record SaveSiteSettingsRequest(
    string Phone, string WhatsApp, string Email, string Address,
    string ExperienceYearsLabel, string CustomerCountLabel, string WorkingHoursLabel,
    string AboutText, string Vision, string Mission,
    string MetaTitle, string MetaDescription, string MetaKeywords,
    string AboutSectionTitle, string? AboutSectionImageUrl,
    string FeaturesSectionTitle, string FeaturesSectionDescription,
    string CtaTitle, string CtaDescription,
    string? GoogleMapsEmbedUrl,
    bool SmtpEnabled, string? SmtpHost, int? SmtpPort, string? SmtpUsername, string? SmtpPassword,
    bool SmtpUseSsl, string? SmtpSenderEmail, string? SmtpSenderName, string? SmtpRecipientEmail);

[ApiController]
[Route("api/site-settings")]
public class SiteSettingsController : ControllerBase
{
    private readonly AppDbContext _db;

    public SiteSettingsController(AppDbContext db)
    {
        _db = db;
    }

    [HttpGet]
    public async Task<ActionResult<SiteSettingsDto>> Get()
    {
        var settings = await _db.SiteSettings.FirstOrDefaultAsync();
        if (settings is null) return NotFound();
        return Ok(ToDto(settings));
    }

    [Authorize]
    [HttpGet("admin")]
    public async Task<ActionResult<SiteSettingsAdminDto>> GetForAdmin()
    {
        var settings = await _db.SiteSettings.FirstOrDefaultAsync();
        if (settings is null) return NotFound();
        return Ok(ToAdminDto(settings));
    }

    [Authorize]
    [HttpPost]
    public async Task<ActionResult<SiteSettingsAdminDto>> Update(SaveSiteSettingsRequest request)
    {
        var settings = await _db.SiteSettings.FirstOrDefaultAsync();
        if (settings is null)
        {
            settings = new SiteSettings();
            _db.SiteSettings.Add(settings);
        }

        settings.Phone = request.Phone;
        settings.WhatsApp = request.WhatsApp;
        settings.Email = request.Email;
        settings.Address = request.Address;
        settings.ExperienceYearsLabel = request.ExperienceYearsLabel;
        settings.CustomerCountLabel = request.CustomerCountLabel;
        settings.WorkingHoursLabel = request.WorkingHoursLabel;
        settings.AboutText = request.AboutText;
        settings.Vision = request.Vision;
        settings.Mission = request.Mission;
        settings.MetaTitle = request.MetaTitle;
        settings.MetaDescription = request.MetaDescription;
        settings.MetaKeywords = request.MetaKeywords;
        settings.AboutSectionTitle = request.AboutSectionTitle;
        settings.AboutSectionImageUrl = request.AboutSectionImageUrl;
        settings.FeaturesSectionTitle = request.FeaturesSectionTitle;
        settings.FeaturesSectionDescription = request.FeaturesSectionDescription;
        settings.CtaTitle = request.CtaTitle;
        settings.CtaDescription = request.CtaDescription;
        settings.GoogleMapsEmbedUrl = request.GoogleMapsEmbedUrl;
        settings.SmtpEnabled = request.SmtpEnabled;
        settings.SmtpHost = request.SmtpHost;
        settings.SmtpPort = request.SmtpPort;
        settings.SmtpUsername = request.SmtpUsername;
        settings.SmtpPassword = request.SmtpPassword;
        settings.SmtpUseSsl = request.SmtpUseSsl;
        settings.SmtpSenderEmail = request.SmtpSenderEmail;
        settings.SmtpSenderName = request.SmtpSenderName;
        settings.SmtpRecipientEmail = request.SmtpRecipientEmail;
        settings.UpdatedAt = DateTime.UtcNow;

        await _db.SaveChangesAsync();
        return Ok(ToAdminDto(settings));
    }

    private static SiteSettingsDto ToDto(SiteSettings s) => new(
        s.Id, s.Phone, s.WhatsApp, s.Email, s.Address,
        s.ExperienceYearsLabel, s.CustomerCountLabel, s.WorkingHoursLabel,
        s.AboutText, s.Vision, s.Mission, s.MetaTitle, s.MetaDescription, s.MetaKeywords,
        s.AboutSectionTitle, s.AboutSectionImageUrl,
        s.FeaturesSectionTitle, s.FeaturesSectionDescription,
        s.CtaTitle, s.CtaDescription,
        s.GoogleMapsEmbedUrl);

    private static SiteSettingsAdminDto ToAdminDto(SiteSettings s) => new(
        s.Id, s.Phone, s.WhatsApp, s.Email, s.Address,
        s.ExperienceYearsLabel, s.CustomerCountLabel, s.WorkingHoursLabel,
        s.AboutText, s.Vision, s.Mission, s.MetaTitle, s.MetaDescription, s.MetaKeywords,
        s.AboutSectionTitle, s.AboutSectionImageUrl,
        s.FeaturesSectionTitle, s.FeaturesSectionDescription,
        s.CtaTitle, s.CtaDescription,
        s.GoogleMapsEmbedUrl,
        s.SmtpEnabled, s.SmtpHost, s.SmtpPort, s.SmtpUsername, s.SmtpPassword,
        s.SmtpUseSsl, s.SmtpSenderEmail, s.SmtpSenderName, s.SmtpRecipientEmail);
}
