namespace TaskU.Api.Models;

public class NewsItem
{
    public int Id { get; set; }
    public string Text { get; set; } = "";
    public DateTime PublishedAt { get; set; } = DateTime.UtcNow;
}
