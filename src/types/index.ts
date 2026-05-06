export interface User {
  id: string;
  name: string;
  cpf: string;
  email: string;
  role: 'student' | 'admin' | 'manager';
  createdAt: string;
  updatedAt: string;
}

export interface AuthUser {
  id: string;
  name: string;
  cpf: string;
  email: string;
  token: string;
  expiresIn: number;
}

export interface ConsumoHistory {
  id: string;
  studentId: string;
  studentName: string;
  entrada: string;
  saida?: string;
  predio: string;
  curso: string;
  status: 'aberto' | 'fechado';
  createdAt: string;
}

export interface StudentProfile {
  id: string;
  name: string;
  cpf: string;
  email: string;
  curso: string;
  validade: string;
  desconto: number;
  ultimoUso?: {
    entrada: string;
    saida?: string;
  };
  codigoBarras: string;
}

export interface ApiError {
  message: string;
  status: number;
  code: string;
}
