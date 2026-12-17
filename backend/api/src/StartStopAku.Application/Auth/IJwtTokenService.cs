using StartStopAku.Domain.Entities;

namespace StartStopAku.Application.Auth;

public interface IJwtTokenService
{
    string GenerateAccessToken(AdminUser user);
    string GenerateRefreshToken();
    DateTime GetRefreshTokenExpiry();
}
