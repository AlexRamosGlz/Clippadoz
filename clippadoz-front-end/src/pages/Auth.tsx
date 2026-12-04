
export default function Auth() {
    return (
        <div className="w-full max-w-sm p-8">


            <form className="flex flex-col gap-4">
                <label className="flex flex-col gap-2 text-sm font-medium text-text">
                    Correo electrónico
                    <input
                        type="email"
                        name="email"
                        autoComplete="email"
                        placeholder="tu@correo.com"
                        required
                        className="rounded-lg border border-border bg-bg px-3 py-2.5 text-text placeholder:text-muted focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                    />
                </label>

                <label className="flex flex-col gap-2 text-sm font-medium text-text">
                    Contraseña
                    <input
                        type="password"
                        name="password"
                        autoComplete="new-password"
                        placeholder="Crea una contraseña"
                        required
                        className="rounded-lg border border-border bg-bg px-3 py-2.5 text-text placeholder:text-muted focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                    />
                </label>

                <button
                    type="submit"
                    className="mt-2 rounded-lg bg-accent px-4 py-2.5 font-semibold text-on-accent transition-colors hover:bg-accent-hover"
                >
                    Crear cuenta
                </button>
            </form>

            <div className="my-6 flex items-center gap-3 text-sm text-muted" id="auth0-signup-separator">
                <span className="h-px flex-1 bg-border" />
                <span>o</span>
                <span className="h-px flex-1 bg-border" />
            </div>

            <button
                type="button"
                className="w-full rounded-lg border border-border px-4 py-2.5 font-semibold text-text transition-colors hover:bg-surface-raised"
            >
                Inicia sesión
            </button>
        </div>
    )
}

