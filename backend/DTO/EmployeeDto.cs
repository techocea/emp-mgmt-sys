namespace backend.DTO;

public record CreateEmployeeRequest(
    string Name,
    string Email,
    string City,
    string Phone
);

public record EmployeeResponse(
    int Id,
    string Name,
    string Email,
    string City,
    string Phone
);