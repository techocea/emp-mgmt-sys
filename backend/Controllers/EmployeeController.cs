using backend.Data;
using backend.DTO;
using backend.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace backend.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class EmployeeController(AppDbContext context) : ControllerBase
    {
        private readonly AppDbContext _context = context;

        [HttpGet("GetEmployees")]
        public async Task<ActionResult<List<EmployeeResponse>>> GetEmployees()
        {
            var employees = await _context.Employees
                .Select(e => new EmployeeResponse(
                    e.Id,
                    e.Name ?? "",
                    e.Email ?? "",
                    e.City ?? "",
                    e.Phone ?? ""
                 ))
                .ToListAsync();
            return Ok(employees);
        }

        [HttpGet("GetEmployeeById/{id:int}")]
        public async Task<ActionResult<EmployeeResponse>> GetEmployeeById(int id)
        {
            var employee = await _context.Employees
            .Where(e => e.Id == id)
            .Select(e => new EmployeeResponse(
                e.Id,
                e.Name ?? "",
                e.Email ?? "",
                e.City ?? "",
                e.Phone ?? ""
            ))
            .FirstOrDefaultAsync();

            if (employee == null)
            {
                return Ok(new { message = "Employee not found." });
            }

            return Ok(employee);
        }

        [HttpPost("CreateEmployee")]
        public async Task<ActionResult<EmployeeResponse>> CreateEmployee(CreateEmployeeRequest request)
        {
            var employee = new Employee
            {
                Name = request.Name,
                Email = request.Email,
                City = request.City,
                Phone = request.Phone
            };

            if (employee == null)
                return Ok(new { message = "Bad Request" });

            _context.Employees.Add(employee);
            await _context.SaveChangesAsync();

            var response = new EmployeeResponse(
                employee.Id,
                employee.Name,
                employee.Email,
                employee.City,
                employee.Phone
        );

            return Ok(new { message = "Employee created successfully!",response });
        }

        [HttpPut("UpdateEmployee/{id:int}")]
        public async Task<ActionResult<EmployeeResponse>> UpdateEmployee(int id, CreateEmployeeRequest request)
        {
            var employee = await _context.Employees
                .FirstOrDefaultAsync(existing => existing.Id == id);

            if (employee == null)
            {
                return NotFound(new { message = "Employee does not exist." });
            }

            employee.Name = request.Name;
            employee.Email = request.Email;
            employee.City = request.City;
            employee.Phone = request.Phone;

            await _context.SaveChangesAsync();

            var response = new EmployeeResponse(
                employee.Id,
                employee.Name ?? string.Empty,
                employee.Email ?? string.Empty,
                employee.City ?? string.Empty,
                employee.Phone ?? string.Empty
            );

            return Ok(new { message = "Employee updated successfully!", response });
        }

        [HttpDelete("DeleteEmployee/{id:int}")]
        public async Task<IActionResult> DeleteEmployee(int id)
        {
            var employee = await _context.Employees.FindAsync(id);
            if (employee == null)
            {
                return Ok(new { message = "Employee not found." });
            }

            _context.Employees.Remove(employee);
            await _context.SaveChangesAsync();

            return NoContent();
        }
    }
}
