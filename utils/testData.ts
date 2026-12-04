import { randomUUID } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';

export interface RegistrationData {
  name: string;
  email: string;
  password: string;
}

export interface UserCredentials {
  email: string;
  password: string;
}

export interface CheckoutData {
  fullName: string;
  email: string;
  phone: string;
  state: string;
  city: string;
  address: string;
  zipCode: string;
}

export const appBaseUrl = 'https://ecom.gotechmasters.com';
export const credentialsFilePath = resolve(process.cwd(), 'utils', 'credentials.json');
export const registrationPassword = 'QaAutomation!842';

export const testData = {
  cartQuantity: 5,
  products: {
    cart: 'Apple',
    wishlist: 'Onion',
  },
  invalidEmail: `missing-${randomUUID()}@example.test`,
  invalidPassword: 'InvalidPassword!842',
  loginErrorMessage: 'These credentials do not match our records.',
  requiredFieldMessage: 'Please fill out this field.',
  checkout: {
    fullName: 'Automation QA',
    phone: '9876543210',
    state: 'Kerala',
    city: 'Kochi',
    address: 'Test Address, Automation Street',
    zipCode: '682030',
  },
} as const;

export function createRegistrationData(): RegistrationData {
  return {
    name: 'Automation QA',
    email: `tmcart.qa.${Date.now()}.${randomUUID().slice(0, 8)}@example.test`,
    password: registrationPassword,
  };
}

export function createCheckoutData(email: string): CheckoutData {
  return { ...testData.checkout, email };
}

export async function saveCredentials(credentials: UserCredentials): Promise<void> {
  await mkdir(dirname(credentialsFilePath), { recursive: true });
  await writeFile(credentialsFilePath, `${JSON.stringify(credentials, null, 2)}\n`, 'utf8');
}

export async function readCredentials(): Promise<UserCredentials> {
  const parsed: unknown = JSON.parse(await readFile(credentialsFilePath, 'utf8'));

  if (
    typeof parsed !== 'object' ||
    parsed === null ||
    !('email' in parsed) ||
    !('password' in parsed) ||
    typeof parsed.email !== 'string' ||
    typeof parsed.password !== 'string'
  ) {
    throw new Error(`Credentials file has an invalid format: ${credentialsFilePath}`);
  }

  return { email: parsed.email, password: parsed.password };
}
