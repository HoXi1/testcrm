export class ApiError extends Error {
    constructor(
        message: string,
        public readonly status: number,
        public readonly details?: unknown
    ) {
        super(message);
        this.name = 'ApiError';
    }
}

type RequestOptions = Omit<RequestInit, 'body'> & { body?: unknown };

const apiUrl = () => process.env.NEXT_PUBLIC_API_URL || 'https://localhost:7185';

export async function apiFetch<T>(
    path: string,
    options: RequestOptions = {}
): Promise<T> {
    const { body, ...init } = options;
    const method = init.method || 'GET';

    try {
        const token =
            typeof window !== 'undefined'
                ? window.localStorage.getItem('dentalcrm_token')
                : null;

        const response = await fetch(`${apiUrl()}${path}`, {
            ...init,
            method,
            body: body === undefined ? undefined : JSON.stringify(body),
            headers: {
                'Content-Type': 'application/json',
                ...(token ? { Authorization: `Bearer ${token}` } : {}),
                ...init.headers,
            },
        });

        if (response.status === 401 && typeof window !== 'undefined') {
            window.localStorage.removeItem('dentalcrm_token');
            window.location.assign('/login');
        }

        if (!response.ok) {
            let data: unknown;
            try {
                data = await response.json();
            } catch {
                data = null;
            }
            throw new ApiError(
                'Zahtjev nije uspješan.',
                response.status,
                data
            );
        }

        if (response.status === 204) return undefined as T;
        return response.json() as Promise<T>;
    } catch (error) {
        // Ako nastane mrežna greška (backend nedostupan) ili SSL greška
        const enabled = process.env.NEXT_PUBLIC_USE_MOCK !== 'false';
        if (enabled) {
            try {
                const { resolveMock } = await import('./mock');
                console.warn(
                    `[DentalCRM] API nije dostupan, korišteni su lokalni ogledni podaci za ${method} ${path}.`
                );
                return resolveMock(path, method, body) as T;
            } catch (mockError) {
                throw error;
            }
        }
        throw error;
    }
}