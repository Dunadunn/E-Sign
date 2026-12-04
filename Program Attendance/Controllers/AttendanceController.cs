using Microsoft.AspNetCore.Mvc;

namespace ProgramAttendance.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AttendanceController : ControllerBase
{
    [HttpPost]
    public IActionResult SubmitAttendance()
    {
        return Ok(new
        {
            Success = true,
            Message = "Attendance submitted."
        });
    }
}