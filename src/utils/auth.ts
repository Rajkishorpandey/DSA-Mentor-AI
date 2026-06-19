// Client-side simulated JWT auth helper with real Base64Url encoding/decoding

export interface UserRegistry {
  username: string;
  email: string;
  passwordHash: string; // simulated
  role?: string;
  avatar?: string;
}

export interface JWTPayload {
  sub: string; // unique user subject ID
  username: string;
  email: string;
  role: string;
  iat: number; // issued at
  exp: number; // expiration
}

const DEFAULT_USERS: UserRegistry[] = [
  {
    username: 'alice_coder',
    email: 'alice@dsamentor.ai',
    passwordHash: 'alice123', // simulated plain hash lookup for simplicity
    role: 'STUDENT',
    avatar: 'AC'
  },
  {
    username: 'bob_stack',
    email: 'bob@dsamentor.ai',
    passwordHash: 'bob123',
    role: 'STUDENT',
    avatar: 'BS'
  }
];

// Helper to encode to Base64Url (safe for JWT parts)
export function base64UrlEncode(str: string): string {
  try {
    const bytes = new TextEncoder().encode(str);
    const binString = Array.from(bytes, (byte) => String.fromCharCode(byte)).join('');
    return btoa(binString)
      .replace(/\+/g, '-')
      .replace(/\//g, '_')
      .replace(/=/g, '');
  } catch (err) {
    return '';
  }
}

// Helper to decode from Base64Url
export function base64UrlDecode(str: string): string {
  try {
    let normalized = str.replace(/-/g, '+').replace(/_/g, '/');
    while (normalized.length % 4) {
      normalized += '=';
    }
    const binString = atob(normalized);
    const bytes = Uint8Array.from(binString, (c) => c.charCodeAt(0));
    return new TextDecoder().decode(bytes);
  } catch (err) {
    return '';
  }
}

// Simulates generating a HS256 JWT token using safe client-side encoding
export function generateJWT(payload: Omit<JWTPayload, 'iat' | 'exp'>): string {
  const header = {
    alg: 'HS256',
    typ: 'JWT'
  };

  const now = Math.floor(Date.now() / 1000);
  const fullPayload: JWTPayload = {
    ...payload,
    iat: now,
    exp: now + 3600 // Valid for 1 hour
  };

  const encodedHeader = base64UrlEncode(JSON.stringify(header));
  const encodedPayload = base64UrlEncode(JSON.stringify(fullPayload));
  
  // Simulated signature key using standard SHA256 simulation representation
  const signatureSecret = 'dsa_mentor_token_secret_hash_key_10283912';
  const rawSignatureInput = `${encodedHeader}.${encodedPayload}.${signatureSecret}`;
  const simulatedSignature = base64UrlEncode(rawSignatureInput).slice(0, 43); // typical HS256 signature length

  return `${encodedHeader}.${encodedPayload}.${simulatedSignature}`;
}

// Decode token without security verifies (client-side decoding representation)
export function decodeJWT(token: string): { header: any; payload: JWTPayload | null; signature: string } | null {
  const parts = token.split('.');
  if (parts.length !== 3) {
    return null;
  }

  try {
    const headerJson = JSON.parse(base64UrlDecode(parts[0]));
    const payloadJson = JSON.parse(base64UrlDecode(parts[1])) as JWTPayload;
    return {
      header: headerJson,
      payload: payloadJson,
      signature: parts[2]
    };
  } catch (err) {
    return null;
  }
}

// Initializer to seed user database in localStorage
export function initializeUsers() {
  if (!localStorage.getItem('dsa_users_registry')) {
    localStorage.setItem('dsa_users_registry', JSON.stringify(DEFAULT_USERS));
  }
}

export function getUsersRegistry(): UserRegistry[] {
  initializeUsers();
  const raw = localStorage.getItem('dsa_users_registry');
  return raw ? JSON.parse(raw) : DEFAULT_USERS;
}

export function saveUsersRegistry(users: UserRegistry[]) {
  localStorage.setItem('dsa_users_registry', JSON.stringify(users));
}

// Check if user is authenticated (valid JWT in localStorage)
export function isAuthenticated(): boolean {
  const token = localStorage.getItem('dsa_auth_token');
  if (!token) return false;
  
  const decoded = decodeJWT(token);
  if (!decoded || !decoded.payload) return false;
  
  // Check if expired
  const now = Math.floor(Date.now() / 1000);
  if (decoded.payload.exp < now) {
    logout();
    return false;
  }
  
  return true;
}

// Get current logged-in user claims from token
export function getCurrentUser(): JWTPayload | null {
  const token = localStorage.getItem('dsa_auth_token');
  if (!token) return null;
  
  const decoded = decodeJWT(token);
  return decoded ? decoded.payload : null;
}

// Log out user
export function logout() {
  localStorage.removeItem('dsa_auth_token');
}
