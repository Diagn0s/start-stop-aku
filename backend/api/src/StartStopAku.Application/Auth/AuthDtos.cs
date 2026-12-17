namespace StartStopAku.Application.Auth;

public record LoginRequest(string Email, string Password);

public record RefreshRequest(string RefreshToken);

public record ChangePasswordRequest(string CurrentPassword, string NewPassword);

public record AuthResponse(string AccessToken, string RefreshToken, DateTime AccessTokenExpiresAt, AdminUserDto User);

public record AdminUserDto(int Id, string Email, string FullName);
