using Microsoft.EntityFrameworkCore;
using TaskU.Api.Models;

namespace TaskU.Api.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    public DbSet<TaskItem> Tasks => Set<TaskItem>();
    public DbSet<CalendarEvent> Events => Set<CalendarEvent>();
    public DbSet<NewsItem> News => Set<NewsItem>();
    public DbSet<AppUser> Users => Set<AppUser>();
public DbSet<UserDailyStat> UserDailyStats => Set<UserDailyStat>();


    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<TaskItem>()
            .Property(t => t.Title)
            .HasMaxLength(200);

        modelBuilder.Entity<CalendarEvent>()
            .Property(e => e.Title)
            .HasMaxLength(200);

        modelBuilder.Entity<NewsItem>()
            .Property(n => n.Text)
            .HasMaxLength(2000);
            modelBuilder.Entity<AppUser>()
    .HasIndex(u => u.Handle)
    .IsUnique();

modelBuilder.Entity<UserDailyStat>()
    .HasIndex(s => new { s.UserId, s.Day })
    .IsUnique();

    }
}
