using Microsoft.EntityFrameworkCore;
using ProgramAttendance.Models;

namespace ProgramAttendance.Data;

public class AttendanceContext : DbContext
{
    public AttendanceContext(DbContextOptions<AttendanceContext> options)
        : base(options)
    {
    }

    public DbSet<Participant> Participants => Set<Participant>();

    public DbSet<AttendanceRecord> AttendanceRecords => Set<AttendanceRecord>();
}