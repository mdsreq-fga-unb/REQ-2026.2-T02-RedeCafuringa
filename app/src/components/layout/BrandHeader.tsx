type BrandHeaderProps = {
    onHome: () => void;
    onLogin?: () => void;
    showTermsLink?: boolean;
};

export function BrandHeader({
    onHome,
    onLogin,
    showTermsLink,
}: BrandHeaderProps) {
    return (
        <header className="topbar">
            <button
                className="brand"
                onClick={onHome}
                aria-label="Cafuringa Network, início"
            >
                <img className="brand-logo" src="/folha-logo.svg" alt="" />
                <span>Cafuringa Network</span>
            </button>
            {(showTermsLink || onLogin) && (
                <div className="topbar-actions">
                    {showTermsLink && (
                        <a className="topbar-terms" href="#/termos">
                            Termos de uso
                        </a>
                    )}
                    {onLogin && (
                        <button className="explore-login" onClick={onLogin}>
                            Entrar
                        </button>
                    )}
                </div>
            )}
        </header>
    );
}
