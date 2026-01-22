namespace TaskU.Api.Models;

public class CalendarEvent
{
    public int Id { get; set; }
    public string Title { get; set; } = "";
    public DateTime StartAt { get; set; }
    public DateTime EndAt { get; set; }
}
