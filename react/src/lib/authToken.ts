
export function getToken(): string {
    const token = localStorage.getItem('token') || "";
    return `Bearer ${token}`
}

export function setToken(token: string) {
    return localStorage.setItem('token', token);
}