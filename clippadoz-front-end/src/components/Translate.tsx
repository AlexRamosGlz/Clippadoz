import { useState } from 'react'
import Menu from '../assets/menu.svg?react'

const languages = [
    { code: 'es', label: 'Español', flag: '🇲🇽' },
    { code: 'en', label: 'English', flag: '🇺🇸' },
] as const

type LanguageCode = (typeof languages)[number]['code']

export default function Translate() {
    const [selectedLanguage, setSelectedLanguage] = useState<LanguageCode>('es')
    const [isOpen, setIsOpen] = useState(false)
    const currentLanguage = languages.find(({ code }) => code === selectedLanguage)!

    return (
        <div className="relative">
            <button
                type="button"
                aria-label={`Idioma seleccionado: ${currentLanguage.label}`}
                aria-haspopup="listbox"
                aria-expanded={isOpen}
                aria-controls="language-list"
                onClick={() => setIsOpen((open) => !open)}
                className="flex items-center gap-2 rounded-lg border border-border bg-surface px-3 py-2 text-sm font-medium text-text transition-colors hover:bg-surface-raised focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
                <Menu className="size-5 shrink-0" aria-hidden="true" />
                <span>{currentLanguage.flag} {currentLanguage.label}</span>
            </button>

            {isOpen && (
                <ul
                    id="language-list"
                    role="listbox"
                    aria-label="Idiomas disponibles"
                    className="absolute right-0 z-10 mt-2 min-w-40 overflow-hidden rounded-lg border border-border bg-surface py-1 text-sm text-text shadow-lg"
                >
                    {languages.map((language) => (
                        <li key={language.code}>
                            <button
                                type="button"
                                role="option"
                                aria-selected={selectedLanguage === language.code}
                                onClick={() => {
                                    setSelectedLanguage(language.code)
                                    setIsOpen(false)
                                }}
                                className={`flex w-full items-center gap-2 px-3 py-2 text-left hover:bg-surface-raised ${
                                    selectedLanguage === language.code ? 'font-semibold text-accent' : ''
                                }`}
                            >
                                <span aria-hidden="true">{language.flag}</span>
                                <span>{language.label}</span>
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    )
}