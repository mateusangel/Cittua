import { useState, createContext, SetStateAction, Dispatch } from 'react'

export type ErrorType = 'jsError' | 'serverError' | 'pageNotFound' | 'token.failed' | 'token.invalid' | 'token.expired' | 'token.notFound' | 'formError' | null

export type ErrorProviderData = {
  errorStatus: boolean;
  errorType: ErrorType;
  setErrorStatus: Dispatch<SetStateAction<boolean>>;
  setErrorType: Dispatch<SetStateAction<ErrorType>>;
}

type PassErrorData = {
  setErrorStatus: Dispatch<SetStateAction<boolean>>;
  setErrorType: Dispatch<SetStateAction<ErrorType>>;
}

const ErrorContext = createContext<ErrorProviderData | null>(null)

const PassErrorProvider: PassErrorData = {
  setErrorStatus: function (): void {
    throw new Error('Function not implemented.');
  },
  setErrorType: function (): void {
    throw new Error('Function not implemented.');
  }
}

function ErrorProvider({ children }: { children: React.ReactNode}) {
  const [errorStatus, setErrorStatus] = useState<boolean>(false)
  const [errorType, setErrorType] = useState<ErrorType>(null)

  PassErrorProvider.setErrorStatus = setErrorStatus;
  PassErrorProvider.setErrorType = setErrorType;

  return (
    <ErrorContext.Provider value={{ errorStatus, errorType, setErrorStatus, setErrorType }}>
      {children}
    </ErrorContext.Provider>
  )
}

export { ErrorContext, ErrorProvider, PassErrorProvider }