namespace StartStopAku.Application.Email;

public interface IEmailService
{
    Task SendContactNotificationAsync(string name, string phone, string email, string subject, string message, CancellationToken ct = default);
}
