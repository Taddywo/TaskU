using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using TaskU.Api.Data;
using TaskU.Api.Dtos;

namespace TaskU.Api.Controllers;

[ApiController]
[Route("api/dashboard")]
public class DashboardController : ControllerBase
{
    private readonly AppDbContext _db;
    public DashboardController(AppDbContext db) => _db = db;

    [HttpGet]
    public async Task<ActionResult<DashboardDto>> Get()
    {
        var now = DateTime.UtcNow;

        var upcomingEvents = await _db.Events
            .Where(e => e.EndAt >= now)
            .OrderBy(e => e.StartAt)
            .Take(3)
            .Select(e => new UpcomingEventDto(e.Id, e.Title, e.StartAt, e.EndAt))
            .ToListAsync();

        var tasks = await _db.Tasks
            .OrderBy(t => t.IsDone)
            .ThenBy(t => t.DueAt)
            .Take(5)
            .Select(t => new TaskDto(t.Id, t.Title, t.IsDone, t.DueAt))
            .ToListAsync();

        var news = await _db.News
            .OrderByDescending(n => n.PublishedAt)
            .Select(n => new NewsDto(n.Id, n.Text, n.PublishedAt))
            .FirstOrDefaultAsync();

        return Ok(new DashboardDto(upcomingEvents, tasks, news));
    }
}
