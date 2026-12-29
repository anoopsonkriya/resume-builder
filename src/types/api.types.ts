interface ApiResponse {
    success: boolean;
    message: string;
    data?: object;
    error?: string;
}

export type { ApiResponse };
