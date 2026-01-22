namespace TaskU.Api.Models;

public class AppUser
{
    public int Id { get; set; }

    public string DisplayName { get; set; } = "";
    public string Handle { get; set; } = ""; // np. gregor123 (bez @)

    public string? AvatarUrl { get; set; } // placeholder na razie

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}
