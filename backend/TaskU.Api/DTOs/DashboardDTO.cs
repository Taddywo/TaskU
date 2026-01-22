namespace TaskU.Api.Dtos;

public record DashboardDto(
    List<UpcomingEventDto> UpcomingEvents,
    List<TaskDto> Tasks,
    NewsDto? News
);

public record UpcomingEventDto(int Id, string Title, DateTime StartAt, DateTime EndAt);
public record TaskDto(int Id, string Title, bool IsDone, DateTime? DueAt);
public record NewsDto(int Id, string Text, DateTime PublishedAt);
