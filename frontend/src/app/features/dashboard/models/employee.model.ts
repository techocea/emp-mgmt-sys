export interface Employee {
  id: number;
  name: string;
  email: string;
  city: string;
  phone: string;
}

export interface CreateEmployeeRequest {
  name: string;
  email: string;
  city: string;
  phone: string;
}
