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
                .Select(e => new EmployeeResponse(e.Id, e.Name, e.Email, e.City, e.Phone))
                .ToListAsync();
            return Ok(employees);
        }

        [HttpGet("GetEmployeeById/{id:int}")]
        public async Task<ActionResult<EmployeeResponse>> GetEmployeeById(int id)
        {
            var employee = await _context.Employees
                .Select(e => new EmployeeResponse(e.Id, e.Name, e.Email, e.City, e.Phone))
                .FirstOrDefaultAsync(e => e.Id == id);
            if (employee == null)
            {
                return Ok(new { message = "Employee not found.", status = false });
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
                return Ok(new { message = "Bad Request", status = false });

            _context.Employees.Add(employee);
            await _context.SaveChangesAsync();

            var response = new EmployeeResponse(
                employee.Id,
                employee.Name,
                employee.Email,
                employee.City,
                employee.Phone
        );

            return Ok(new { message = "Employee created successfully!", response, status = true });
        }

        [HttpPut("UpdateEmployee/{id:int}")]
        public async Task<IActionResult> UpdateEmployee(int id, Employee employee)
        {
            if (id != employee.Id)
            {
                return Ok(new { message = "Bad Request.", status = false });
            }

            var employeeExists = await _context.Employees.AnyAsync(existing => existing.Id == id);
            if (!employeeExists)
            {
                return Ok(new { message = "Employee does not exist.", status = false });
            }

            _context.Entry(employee).State = EntityState.Modified;
            await _context.SaveChangesAsync();

            return Ok(new { message = "Employee updated.", status = true });
        }

        [HttpDelete("DeleteEmployee/{id:int}")]
        public async Task<IActionResult> DeleteEmployee(int id)
        {
            var employee = await _context.Employees.FindAsync(id);
            if (employee == null)
            {
                return Ok(new { message = "Employee not found.", status = false });
            }

            _context.Employees.Remove(employee);
            await _context.SaveChangesAsync();

            return Ok(new { message = "Employee deleted.", status = true });
        }
    }
}
