namespace TaskU.Api.DTOs;

public record UserProfileDTO(
    int Id,
    string DisplayName,
    string Handle,
    string? AvatarUrl,
    int DaysStreak,
    int Points
);