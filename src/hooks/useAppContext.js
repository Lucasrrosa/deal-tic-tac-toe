import { use } from "react"
import { AppContext } from "../contexts/AppContext"

export function useAppContext() {
  const appContext = use(AppContext)
  if(!appContext)
    throw new Error('AppContext is not provided. Please wrap your component with AppContextProvider.')

  return appContext
}