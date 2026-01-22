namespace TaskU.Api.Models;

public class UserDailyStat
{
    public int Id { get; set; }

    public int UserId { get; set; }
    public AppUser User { get; set; } = null!;

    // data w UTC "bez godziny"
    public DateTime Day { get; set; }

    public int PointsEarned { get; set; }
}
