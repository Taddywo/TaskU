using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using TaskU.Api.Data;
using TaskU.Api.DTOs;

namespace TaskU.Api.Controllers;

[ApiController]
[Route("api/profile")]
public class ProfileController : ControllerBase
{
    private readonly AppDbContext _db;
    public ProfileController(AppDbContext db) => _db = db;

    // Na teraz: "aktualny user" = 1
    [HttpGet]
    public async Task<ActionResult<UserProfileDTO>> Get()
    {
        const int userId = 1;
        var user = await _db.Users.FirstOrDefaultAsync(u => u.Id == userId);
        if (user is null) return NotFound();

        var points = await _db.UserDailyStats
            .Where(s => s.UserId == userId)
            .SumAsync(s => (int?)s.PointsEarned) ?? 0;

        var streak = await CalculateStreakAsync(userId);

        return Ok(new UserProfileDTO(
            user.Id,
            user.DisplayName,
            "@" + user.Handle,
            user.AvatarUrl,
            streak,
            points
        ));
    }

    private async Task<int> CalculateStreakAsync(int userId)
    {
        // bierzemy dni z punktami > 0, sortujemy malejąco i liczymy ciągłość od dziś
        var days = await _db.UserDailyStats
            .Where(s => s.UserId == userId && s.PointsEarned > 0)
            .Select(s => s.Day)
            .ToListAsync();

        var set = days.Select(d => d.Date).ToHashSet();
        var day = DateTime.UtcNow.Date;

        int streak = 0;
        while (set.Contains(day))
        {
            streak++;
            day = day.AddDays(-1);
        }
        return streak;
    }
}
