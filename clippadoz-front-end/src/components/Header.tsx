import Translate from './Translate'
import Logo from './Logo'

export default function Header() {
    return (
        <header className="flex min-h-16 w-full items-center justify-between border-b border-border bg-surface px-4 py-2 sm:px-8">
            <a href="/" aria-label="Clippadoz, inicio" className="flex min-w-0 items-center">
                <Logo size={140} />
            </a>
            <Translate />
        </header>
    )
}