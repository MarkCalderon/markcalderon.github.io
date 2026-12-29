import { createContext, useContext } from 'react'

/** Opens the contact form. Pass a client name to title it after a case study, or null. */
export const ContactContext = createContext<(topic: string | null) => void>(() => {})

export const useOpenContact = () => useContext(ContactContext)
