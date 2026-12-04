namespace ProgramAttendance.Models;

public class AttendanceRecord
{
    public int AttendanceRecordId { get; set; }

    public int ParticipantId { get; set; }

    public DateTime AttendanceDate { get; set; }

    public DateTime? AMSignIn { get; set; }

    public DateTime? AMSignOut { get; set; }

    public DateTime? PMSignIn { get; set; }

    public DateTime? PMSignOut { get; set; }

    public string? AMSignature { get; set; }

    public string? PMSignature { get; set; }

    public Participant? Participant { get; set; }
}