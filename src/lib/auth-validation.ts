export function isSignupPasswordValid(password: string): boolean {
  return password.length >= 8;
}