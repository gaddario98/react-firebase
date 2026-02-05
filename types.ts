import type { User, UserCredential } from 'firebase/auth'

export interface AuthResponse {
  success: boolean
  error?: string
  user?: User
}

export interface LoginProps {
  email: string
  password: string
}
export type FirebaseAuthState = {
  id: string
  accountVerified?: boolean
  isLogged?: boolean
  token?: string
  phoneNumber?: string
  email?: string
}

export interface FirebaseNotificationMessage {
  message: string
  type: 'success' | 'error' | 'info' | 'warning'
  autoHideDuration?: number
  textTransOption?: Record<string, unknown>
  ns?: string
}
export interface FirebaseTranslationOptions {
  [key: string]: string | number | boolean | undefined
  ns?: string
}

export interface LoginMethod {
  loginWithEmail: (props: LoginProps) => Promise<UserCredential>
  registerWithEmail: (props: LoginProps & { name: string }
  ) => Promise<UserCredential>
  logout: () => Promise<void>
  loginWithGoogle: (locale?:string) => Promise<UserCredential>
  loginWithApple: (locale?:string) => Promise<UserCredential>
}

export type ErrorWrapper<T> = T extends (...args: infer P) => unknown
  ? (...args: P) => Promise<AuthResponse>
  : never

export type AuthErrorFunction = (operation: () => Promise<UserCredential>) => Promise<AuthResponse>
export interface FirebaseConfigProps {
  showNotification?: (notification: FirebaseNotificationMessage) => void
  translateText?: (key: string, options?: FirebaseTranslationOptions) => string
  authErrorFunction:AuthErrorFunction
  loginMethods: LoginMethod
}
