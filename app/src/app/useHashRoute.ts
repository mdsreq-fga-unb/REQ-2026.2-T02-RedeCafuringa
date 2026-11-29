import { useCallback, useEffect, useState } from "react";

const getInitialRoute = () => {
    const requested = window.location.hash.slice(1) || "/explorar";
    if (requested === "/") return "/explorar";
    return [
        "/perfil",
        "/explorar",
        "/termos",
        "/buscar",
        "/admin/acesso",
        "/admin/entrar",
        "/cadastro/administrador",
        "/conta-criada/admin",
        "/catalogo",
        "/produtos/novo",
        "/experiencias/nova",
        "/oferta-publicada",
        "/entrar",
        "/recuperar-acesso",
        "/nova-senha",
        "/conta",
        "/escolher-perfil",
        "/login/consumer",
        "/login/producer",
        "/cadastro",
        "/catalogo",
        "/produtos",
        "/experiencias",
        "/entrar",
        "/cadastro/trajetoria",
        "/minha-trajetoria",
        "/cadastro/consumidor",
        "/conta-criada/consumer",
        "/conta-criada/producer",
        "/notificacoes",
        "/reservas",
        "/pre-reserva-enviada",
    ].includes(requested.split("?")[0]) ||
        requested.startsWith("/oferta/") ||
        /^\/notificacoes\/[^/?]+$/.test(requested.split("?")[0]) ||
        /^\/pre-reserva\/[^/?]+$/.test(requested.split("?")[0]) ||
        /^\/reservas\/[^/?]+(?:\/cancelar)?$/.test(requested.split("?")[0]) ||
        /^\/produtor\/[^/?]+$/.test(requested.split("?")[0]) ||
        /^\/admin\/usuarios(?:\/[^/?]+)?$/.test(requested.split("?")[0])
        ? requested
        : "/explorar";
};

export function useHashRoute() {
    const [route, setRoute] = useState(getInitialRoute);

    useEffect(() => {
        const syncRoute = () => {
            const hash = window.location.hash;
            if (!hash || hash === "#/") {
                window.history.replaceState(
                    window.history.state,
                    "",
                    "#/explorar",
                );
            }
            setRoute(getInitialRoute());
        };
        syncRoute();
        window.addEventListener("hashchange", syncRoute);
        return () => window.removeEventListener("hashchange", syncRoute);
    }, []);

    const navigate = useCallback((path: string, { replace = false } = {}) => {
        if (replace) {
            window.history.replaceState(window.history.state, "", "#" + path);
        } else {
            window.location.hash = path;
        }
        // Alterar para o mesmo hash não emite hashchange. Sincroniza também
        // o estado da tela para que Início/Explorar nunca preserve uma tela antiga.
        setRoute(getInitialRoute());
    }, []);

    return { route, navigate };
}
