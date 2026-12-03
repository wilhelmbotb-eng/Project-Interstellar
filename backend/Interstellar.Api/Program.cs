using Interstellar.Api.Data;
using Interstellar.Api.Models;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

var connectionString = builder.Configuration.GetConnectionString("Default")
    ?? "Data Source=interstellar.db";

builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlite(connectionString));

builder.Services
    .AddIdentityApiEndpoints<AppUser>(options =>
    {
        options.User.RequireUniqueEmail = true;
        options.Password.RequiredLength = 8;
        options.Password.RequireDigit = true;
        options.Password.RequireUppercase = false;
        options.Password.RequireNonAlphanumeric = false;
    })
    .AddEntityFrameworkStores<AppDbContext>();

builder.Services.AddAuthorization();

builder.Services.AddCors(options =>
{
    options.AddPolicy("Launcher", policy =>
    {
        var origins = builder.Configuration.GetSection("Cors:AllowedOrigins").Get<string[]>() ?? [];
        if (builder.Environment.IsDevelopment())
            policy.SetIsOriginAllowed(_ => true);
        else if (origins.Length > 0)
            policy.WithOrigins(origins);
        policy.AllowAnyHeader().AllowAnyMethod();
    });
});

var app = builder.Build();

using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
    await db.Database.EnsureCreatedAsync();
}

app.UseCors("Launcher");
app.UseAuthentication();
app.UseAuthorization();

app.MapGet("/health", () => Results.Ok(new
{
    status = "ok",
    service = "INTERSTELLAR API",
    utc = DateTime.UtcNow
}));

// ASP.NET Core Identity provides /register, /login, /refresh and account endpoints.
// The launcher must use HTTPS when connecting to a deployed instance.
app.MapGroup("/auth").MapIdentityApi<AppUser>();

app.MapGet("/api/profile", (AppUser user) => Results.Ok(new
{
    id = user.Id,
    email = user.Email,
    displayName = user.DisplayName,
    createdAtUtc = user.CreatedAtUtc
}))
.RequireAuthorization()
.AddEndpointFilter(async (context, next) =>
{
    var userManager = context.HttpContext.RequestServices.GetRequiredService<UserManager<AppUser>>();
    var principal = context.HttpContext.User;
    var user = await userManager.GetUserAsync(principal);
    return user is null ? Results.Unauthorized() : await next(context);
});

app.MapGet("/api/seasons", () => Results.Ok(new[]
{
    new { id = "s1", name = "Season 1", chapter = 1, number = 1, status = "archived" },
    new { id = "s2", name = "Season 2", chapter = 1, number = 2, status = "archived" },
    new { id = "s3", name = "Season 3", chapter = 1, number = 3, status = "archived" },
    new { id = "s4", name = "Season 4", chapter = 1, number = 4, status = "archived" },
    new { id = "s5", name = "Season 5", chapter = 1, number = 5, status = "archived" },
    new { id = "s6", name = "Season 6", chapter = 1, number = 6, status = "archived" },
    new { id = "s7", name = "Season 7", chapter = 1, number = 7, status = "archived" },
    new { id = "s8", name = "Season 8", chapter = 1, number = 8, status = "archived" },
    new { id = "s9", name = "Season 9", chapter = 1, number = 9, status = "archived" },
    new { id = "sx", name = "Season X", chapter = 1, number = 10, status = "featured" }
}));

app.Run();
