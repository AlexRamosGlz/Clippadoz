import clippadozLogo from '../assets/clippadoz-logo-transparente.png'

type LogoProps = {
    size?: number
}

export default function Logo({ size = 140 }: LogoProps) {
    return (
        <img
            src={clippadozLogo}
            alt="Clippadoz"
            style={{ width: size }}
            className="h-auto max-w-full object-contain"
        />
    )
}