import { ExperienceScheduleEditor } from "./ExperienceScheduleEditor";
import { whatsAppContactUrl } from "@/features/contact";
import { useEffect, useState } from "react";
import { BackButton } from "@/components/navigation/BackButton";
import { ActionButton } from "@/components/ui/ActionButton";
import {
    getPublicTrajectory,
    type PublicTrajectory,
} from "@/features/trajectory/trajectoryService";
import { getExperienceDetails } from "./catalogItems";
import { getProductDetails } from "./productDetailsService";
import { OfferDetailsPage } from "./OfferDetailsPage";
import { productToOffer } from "./productOffer";
import { offerDetailsRoute } from "./offerNavigation";
import type { Product } from "./productTypes";
import { bookingRoute } from "@/features/bookings/bookingRoutes";

type State = {
    status: "loading" | "ready" | "missing" | "error";
    product?: Product;
    profile?: PublicTrajectory;
};
type Props = {
    id: string;
    experience?: boolean;
    canViewContact?: boolean;
    /** HU44: quem está vendo pode solicitar pré-reserva (visitante ou consumidor). */
    bookingAvailable?: boolean;
    scheduleEditorOwnerId?: string;
    backPath?: string;
    onNavigate: (path: string) => void;
};

export function ProductOfferDetails({
    id,
    experience = false,
    canViewContact = false,
    bookingAvailable = false,
    scheduleEditorOwnerId,
    backPath = "/produtos",
    onNavigate,
}: Props) {
    const [state, setState] = useState<State>({ status: "loading" });
    const [attempt, setAttempt] = useState(0);
    useEffect(() => {
        const controller = new AbortController();
        const load = experience
            ? getExperienceDetails(id, controller.signal)
            : getProductDetails(id, controller.signal);
        void load
            .then((product) => {
                if (controller.signal.aborted) return;
                if (!product) {
                    setState({ status: "missing" });
                    return;
                }
                setState({ status: "ready", product });
                // HU39: o contato vem do perfil público do responsável, que só
                // traz o telefone autorizado apenas para sessões autenticadas.
                if (product.producerId) {
                    void getPublicTrajectory(
                        product.producerId,
                        controller.signal,
                    )
                        .then((profile) => {
                            if (!controller.signal.aborted)
                                setState({
                                    status: "ready",
                                    product,
                                    profile,
                                });
                        })
                        .catch(() => {
                            /* O contato opcional não impede a leitura do produto. */
                        });
                }
            })
            .catch(() => {
                if (!controller.signal.aborted) setState({ status: "error" });
            });
        return () => controller.abort();
    }, [id, experience, attempt, canViewContact]);

    if (state.status === "ready" && state.product) {
        const { product, profile } = state;
        return (
            <>
                <OfferDetailsPage
                    offer={productToOffer(product)}
                    contactLoginSubject={
                        canViewContact
                            ? undefined
                            : `${experience ? "experiencia" : "produto"}/${id}`
                    }
                    producerName={product.producerName}
                    producerRoute={
                        profile && `/produtor/${encodeURIComponent(profile.id)}`
                    }
                    contactUrl={whatsAppContactUrl(
                        canViewContact ? profile?.telefone : undefined,
                        product.name,
                        {
                            kind: experience ? "experience" : "product",
                            route: offerDetailsRoute(id, experience),
                        },
                    )}
                    backPath={backPath}
                    onNavigate={onNavigate}
                    onRequestBooking={
                        experience && bookingAvailable
                            ? () => onNavigate(bookingRoute(id))
                            : undefined
                    }
                />
                {experience &&
                    scheduleEditorOwnerId &&
                    product.producerId === scheduleEditorOwnerId && (
                        <ExperienceScheduleEditor
                            key={product.id}
                            experience={product}
                        />
                    )}
            </>
        );
    }
    return (
        <>
            <BackButton label="Voltar" onClick={() => onNavigate(backPath)} />
            <section
                className="offer-page"
                aria-busy={state.status === "loading"}
            >
                {state.status === "loading" && (
                    <p role="status">Carregando oferta...</p>
                )}
                {state.status === "missing" && (
                    <>
                        <h1>
                            {experience
                                ? "Experiência indisponível"
                                : "Produto indisponível"}
                        </h1>
                        <p role="alert">
                            {experience
                                ? "Experiência não encontrada ou indisponível para consulta"
                                : "Produto não encontrado ou indisponível para consulta"}
                        </p>
                    </>
                )}
                {state.status === "error" && (
                    <>
                        <h1>
                            {experience
                                ? "Detalhes da experiência"
                                : "Detalhes do produto"}
                        </h1>
                        <p role="alert">
                            Não foi possível carregar a oferta. Verifique sua
                            conexão e tente novamente
                        </p>
                        <ActionButton
                            variant="outline"
                            onClick={() => {
                                setState({ status: "loading" });
                                setAttempt((value) => value + 1);
                            }}
                        >
                            Tentar novamente
                        </ActionButton>
                    </>
                )}
            </section>
        </>
    );
}
