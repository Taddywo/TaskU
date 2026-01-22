using TaskU.Api.Models;

namespace TaskU.Api.Data;

public static class DbSeeder
{
    public static void Seed(AppDbContext db)
    {
        var now = DateTime.UtcNow;
        var today = now.Date;

        // ----- TASKS -----
        AddTaskIfMissing(db, "Wynieść śmieci", isDone: true, dueAt:now.AddHours(5) );
        AddTaskIfMissing(db, "Umyć naczynia", isDone: true, dueAt:now.AddHours(5) );
        AddTaskIfMissing(db, "Nastawić pranie", isDone: false, dueAt: null);

        // ----- EVENTS -----
        AddEventIfMissing(db, "Dentysta", startAt: today.AddHours(12), endAt: today.AddHours(240));
        AddEventIfMissing(db, "Spotkanie", startAt: today.AddHours(13.5), endAt: today.AddHours(240));

        // ----- NEWS -----
        AddNewsIfMissing(db,
            "Wprowadzono najnowszą wersję zmian, opracowano procedury poprawiające jakość działania aplikacji...",
            publishedAt: now);

        var user = AddUserIfMissing(db, displayName: "Grzegorz Nowak", handle: "gregor123", avatarUrl: null);

        for (int i = 0; i < 12; i++)
        {
            var day = today.AddDays(-i);
            AddDailyStatIfMissing(db, userId: user.Id, day: day, pointsEarned: 30);
        }
        db.SaveChanges();
    }

    private static void AddTaskIfMissing(AppDbContext db, string title, bool isDone, DateTime? dueAt)
    {
        var exists = db.Tasks.Any(t => t.Title == title);
        if (exists) return;

        db.Tasks.Add(new TaskItem
        {
            Title = title,
            IsDone = isDone,
            DueAt = dueAt,
            CreatedAt = DateTime.UtcNow
        });
    }

    private static void AddEventIfMissing(AppDbContext db, string title, DateTime startAt, DateTime endAt)
    {
        var exists = db.Events.Any(e =>
            e.Title == title &&
            e.StartAt == startAt &&
            e.EndAt == endAt);

        if (exists) return;

        db.Events.Add(new CalendarEvent
        {
            Title = title,
            StartAt = startAt,
            EndAt = endAt
        });
    }

    private static void AddNewsIfMissing(AppDbContext db, string text, DateTime publishedAt)
    {
        // sprawdzamy po początku tekstu, żeby drobne zmiany nie dublowały
        var key = text.Length > 40 ? text.Substring(0, 40) : text;

        var exists = db.News.Any(n => n.Text.StartsWith(key));
        if (exists) return;

        db.News.Add(new NewsItem
        {
            Text = text,
            PublishedAt = publishedAt
        }
        );
    }

      private static AppUser AddUserIfMissing(AppDbContext db, string displayName, string handle, string? avatarUrl)
{
    var user = db.Users.FirstOrDefault(u => u.Handle == handle);
    if (user != null) return user;

    user = new AppUser
    {
        DisplayName = displayName,
        Handle = handle,
        AvatarUrl = avatarUrl,
        CreatedAt = DateTime.UtcNow
    };

    db.Users.Add(user);
    db.SaveChanges(); // ważne: tu dostajesz user.Id z IDENTITY
    return user;
}


    private static void AddDailyStatIfMissing(AppDbContext db, int userId, DateTime day, int pointsEarned)
    {
        var d = day.Date;

        var exists = db.UserDailyStats.Any(s => s.UserId == userId && s.Day == d);
        if (exists) return;

        db.UserDailyStats.Add(new UserDailyStat
        {
            UserId = userId,
            Day = d,
            PointsEarned = pointsEarned
        });
    }
    
}
