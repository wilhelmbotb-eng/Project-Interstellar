using Microsoft.AspNetCore.Identity;

namespace Interstellar.Api.Models;

public sealed class AppUser : IdentityUser
{
    public string DisplayName { get; set; } = string.Empty;
    public DateTime CreatedAtUtc { get; set; } = DateTime.UtcNow;
}
