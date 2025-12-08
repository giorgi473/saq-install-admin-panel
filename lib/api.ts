// export const API_URL =
//   process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api/v1";

// export interface ApiResponse<T = any> {
//   statusCode: number;
//   message?: string;
//   data?: T;
//   user?: T;
//   profile?: T;
//   count?: number;
//   success?: boolean;
// }

// export class ApiError extends Error {
//   constructor(public statusCode: number, message: string) {
//     super(message);
//     this.name = "ApiError";
//   }
// }

// export async function apiCall<T = any>(
//   endpoint: string,
//   options: RequestInit = {},
//   token?: string
// ): Promise<ApiResponse<T>> {
//   const headers: HeadersInit = {
//     "Content-Type": "application/json",
//     ...options.headers,
//   };

//   if (token) {
//     headers["Authorization"] = `Bearer ${token}`;
//   }

//   const response = await fetch(`${API_URL}${endpoint}`, {
//     ...options,
//     headers,
//   });

//   const data = await response.json();

//   if (!response.ok) {
//     throw new ApiError(response.status, data.message || "API Error");
//   }

//   return data;
// }
export const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api/v1";

export interface ApiResponse<T = any> {
  statusCode: number;
  message?: string;
  data?: T;
  user?: T;
  profile?: T;
  count?: number;
  success?: boolean;
}

export class ApiError extends Error {
  constructor(public statusCode: number, message: string) {
    super(message);
    this.name = "ApiError";
  }
}

export async function apiCall<T = any>(
  endpoint: string,
  options: RequestInit = {},
  token?: string
): Promise<ApiResponse<T>> {
  // **headers-ის ტიპი შევცვალეთ Record<string, string>-ზე, რათა დაშვებული იყოს ინდექსირება**
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...((options.headers as Record<string, string>) || {}), // ტიპის დასტური (Type Assertion) უკეთესი თავსებადობისთვის
  };

  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
  });

  const data = await response.json();

  if (!response.ok) {
    throw new ApiError(response.status, data.message || "API Error");
  }

  return data;
}
