namespace ProgramAttendance.Models;

public class Participant
{
    public int ParticipantId { get; set; }

    public string FirstName { get; set; } = string.Empty;

    public string LastName { get; set; } = string.Empty;

    public bool Active { get; set; } = true;

    public string FullName => $"{FirstName} {LastName}";
}