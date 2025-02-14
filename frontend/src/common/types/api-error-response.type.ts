export type ApiErrorResponse = {
    status: number;
    message: string;
    errors?: string[];
    timestamp?: string;
};