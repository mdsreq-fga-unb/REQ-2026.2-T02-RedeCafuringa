import { TermsDialog, TermsText } from "@/features/terms/TermsDialog";
import { useCallback, useEffect, useState } from "react";
import { BrandHeader, BottomNavigation } from "@/components";
import { AccountPage } from "@/features/account";
import {
    AdminAccessPage,
    AdminSignupPage,
    AdminSignupSuccessPage,
    AdminLoginPage,
    registerAdmin,
    ConsumerProfileSelectionPage,
    ConsumerSignupPage,
    ConsumerSignupSuccessPage,
    LoginPage,
    ProducerSignupSuccessPage,
    registerConsumer,
    useDemoSession,
} from "@/features/auth";
import {
    createWhatsAppUrl,
    isWhatsAppContactAvailable,
    useContactSettings,
    whatsAppContactUrl,
} from "@/features/contact";
import { ProfilePage } from "@/features/profile";
import { demoPublicProfiles } from "@/features/profile/publicProfileDemo";
import { ExplorePage } from "@/features/profile/ExplorePage";
import { SearchResultsPage } from "@/features/search/SearchResultsPage";
import type { AuthResult, Role } from "@/shared/types";
import {
    offerDetailsRoute,
    rememberOfferOrigin,
    offerReturnRoute,
} from "@/features/offers/offerNavigation";
import { contactReturnRoute, postLoginRoute } from "./postLoginRoute";
import { useHashRoute } from "./useHashRoute";
import { RegisterPage } from "@/features/register";
import "../App.css";
import { isMockAuthEnabled } from "@/features/auth/authMode";
import { DemoNavigation } from "@/features/auth/DemoNavigation";
import { RecoverAccessPage, ResetPasswordPage } from "@/features/recovery";
import { getMockRecoveryLink } from "@/features/recovery/mockRecovery";
import { AdminUsersPage } from "@/features/users/AdminUsersPage";
import { TrajectoryPage } from "@/features/trajectory/TrajectoryPage";
import { TrajectoryForm } from "@/features/trajectory/TrajectoryForm";
import { PublicTrajectoryPage } from "@/features/trajectory/PublicTrajectoryPage";
import { useProducerSignup } from "@/features/trajectory/useProducerSignup";
import {
    CatalogPage,
    offers,
    OfferDetailsPage,
    ProductCatalog,
    ProductOfferDetails,
} from "@/features/offers";
import { ProductRegistrationPage } from "@/features/offers/ProductRegistrationPage";
import { ProductPublishedPage } from "@/features/offers/ProductPublishedPage";
import type { RegisteredExperience } from "@/features/offers/experienceService";
import type { RegisteredProduct } from "@/features/offers/productService";
import { apiResourceUrl } from "@/shared/api";
import { BookingRoutePage } from "@/features/bookings/BookingRoutePage";
import { BookingSentPage } from "@/features/bookings/BookingSentPage";
import { useUnreadBookingUpdates } from "@/features/bookings/useUnreadBookingUpdates";
import { BookingNotificationsPage } from "@/features/bookings/BookingNotificationsPage";
import { BookingsPage } from "@/features/bookings/BookingsPage";
import { BookingDetailPage } from "@/features/bookings/BookingDetailPage";
import { BookingCancelPage } from "@/features/bookings/BookingCancelPage";
import {
    ReceivedBookingPage,
    ReceivedBookingsPage,
} from "@/features/bookings/ReceivedBookingsPage";
import {
    BOOKING_SENT_ROUTE,
    BOOKINGS_LIST_ROUTE,
    RECEIVED_BOOKINGS_ROUTE,
    parseReceivedBookingRoute,
    bookingConsultationLoginRoute,
    bookingConsultationReturnRoute,
    parseBookingConsultationRoute,
    bookingAccess,
    bookingLoginRoute,
    bookingReturnRoute,
    bookingRoute,
    canRequestBooking,
    experienceDetailsRoute,
    parseBookingRoute,
} from "@/features/bookings/bookingRoutes";

function signInDestination(
    route: string,
    role: Role,
    contactSubject: string | null,
): string {
    return (
        bookingConsultationReturnRoute(route, role) ??
        bookingReturnRoute(route, role) ??
        postLoginRoute(role, contactSubject)
    );
}

export function App() {
    const [exploreCategory, setExploreCategory] = useState("Produtos");
    const [exploreSearch, setExploreSearch] = useState("");
    const [publishedProducts, setPublishedProducts] = useState<
        (RegisteredProduct | RegisteredExperience)[]
    >([]);
    const { route, navigate: changeRoute } = useHashRoute();
    const navigate = useCallback(
        (next: string) => {
            rememberOfferOrigin(next, route);
            changeRoute(next);
        },
        [route, changeRoute],
    );
    const {
        role,
        consumerName,
        email,
        cpf,
        userId,
        signIn,
        signOut,
        saveConsumerName,
        termsAccepted,
        acceptTerms,
        sessionToken,
    } = useDemoSession();
    const [declinedTermsFor, setDeclinedTermsFor] = useState<string | null>(
        null,
    );
    const requiresTerms =
        (role === "consumer" || role === "producer") && termsAccepted === false;
    const showTerms = requiresTerms && declinedTermsFor !== sessionToken;
    const canManageCatalog = role === "producer" && !requiresTerms;
    const signup = useProducerSignup(
        (auth) => {
            signIn(auth);
            navigate("/conta-criada/producer");
        },
        () => navigate("/cadastro"),
    );
    const endAdminSession = useCallback(() => {
        signOut();
        navigate("/admin/entrar");
    }, [signOut, navigate]);
    const { settings, draft, setDraft, saved, setSaved, save } =
        useContactSettings();

    const path = route.split("?")[0];
    const termsBlocked =
        requiresTerms &&
        ![
            "/explorar",
            "/catalogo",
            "/buscar",
            "/perfil",
            "/produtos",
            "/experiencias",
            "/conta",
            "/termos",
            "/recuperar-acesso",
            "/nova-senha",
        ].includes(path) &&
        !path.startsWith("/produtor/") &&
        !path.startsWith("/oferta/");
    const declineTerms = () => {
        setDeclinedTermsFor(sessionToken);
        if (termsBlocked) navigate("/explorar");
    };
    // Rotas administrativas não consultam pré-reservas: o titular de outro
    // perfil só pode consultar o próprio cadastro antes da autorização (HU04).
    const notificationsToken =
        (role === "consumer" || role === "producer") &&
        !requiresTerms &&
        !path.startsWith("/admin")
            ? localStorage.getItem("cafuringa-token")
            : null;
    const { hasUnread, reportUpdates, updates, received, reportReceived } =
        useUnreadBookingUpdates(
            notificationsToken
                ? `${role}:${userId}:${notificationsToken}`
                : null,
            path === RECEIVED_BOOKINGS_ROUTE,
            role === "producer",
        );
    const published = publishedProducts.at(-1);
    const catalogOffers = [
        ...publishedProducts.map((product) => ({
            id: product.id,
            title: product.nome,
            category: product.categoria,
            image: product.fotos[0]
                ? isMockAuthEnabled && /^data:image\//.test(product.fotos[0])
                    ? product.fotos[0]
                    : apiResourceUrl(product.fotos[0])
                : "",
            price: `${new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format("valorPorPessoa" in product ? product.valorPorPessoa : product.precoPorUnidade)} / ${"valorPorPessoa" in product ? "pessoa" : "unidade"}`,
            details: [
                `Produtora: ${product.produtor.nomeIniciativa}`,
                // HU20 CA03 / HU21 CA08: propriedade divulgada pelo responsável.
                ...("localidade" in product.produtor &&
                product.produtor.localidade
                    ? [`Propriedade: ${product.produtor.localidade}`]
                    : []),
                ...("local" in product
                    ? [product.local, product.duracao]
                    : [`${product.gramasPorUnidade} g por unidade`]),
            ],
            description: product.descricao,
        })),
        // Ofertas fictícias só na demonstração; com a API real o catálogo
        // mostra apenas o que os produtores cadastraram (HU19 CA02).
        ...(isMockAuthEnabled ? offers : []),
    ];
    useEffect(() => {
        if (path === "/oferta-publicada" && !published) navigate("/catalogo");
    }, [path, published, navigate]);
    const isExperienceRegisterRoute = path === "/experiencias/nova";
    const isOfferRegisterRoute = [
        "/produtos/novo",
        "/experiencias/nova",
    ].includes(path);
    const productBlocked =
        isOfferRegisterRoute &&
        (role !== "producer" || !localStorage.getItem("cafuringa-token"));
    useEffect(() => {
        if (productBlocked) navigate(role ? "/conta" : "/login/producer");
    }, [productBlocked, role, navigate]);
    const trajectoryBlocked =
        path === "/minha-trajetoria" &&
        (role !== "producer" || !localStorage.getItem("cafuringa-token"));
    const missingSignup = path === "/cadastro/trajetoria" && !signup.details;
    const lockedSignup = path === "/cadastro" && signup.created;
    const { details: signupDetails, reset: resetSignup } = signup;
    useEffect(() => {
        if (trajectoryBlocked) navigate(role ? "/conta" : "/login/producer");
        if (missingSignup) navigate("/cadastro");
        if (lockedSignup) navigate("/cadastro/trajetoria");
    }, [trajectoryBlocked, missingSignup, lockedSignup, role, navigate]);
    useEffect(() => {
        if (
            path !== "/cadastro" &&
            path !== "/cadastro/trajetoria" &&
            signupDetails
        )
            resetSignup();
    }, [path, signupDetails, resetSignup]);
    const query = new URLSearchParams(route.split("?")[1] || "");
    const recoveryPerfil = query.get("perfil");
    const recoveryProfile =
        recoveryPerfil === "consumer" || recoveryPerfil === "producer"
            ? recoveryPerfil
            : undefined;
    const isLoginRoute = path === "/entrar" || path.startsWith("/login/");
    const contactSubject = isLoginRoute ? query.get("contato") : null;
    const fromContact = Boolean(contactSubject);
    const justRegistered = query.get("cadastro") === "ok";
    const justRecovered = query.get("recuperacao") === "ok";
    const canResumeLogin = fromContact || (!justRegistered && !justRecovered);
    useEffect(() => {
        if (
            role &&
            isLoginRoute &&
            canResumeLogin &&
            (sessionToken || contactSubject)
        ) {
            changeRoute(signInDestination(route, role, contactSubject), {
                replace: true,
            });
        }
    }, [
        role,
        sessionToken,
        isLoginRoute,
        canResumeLogin,
        route,
        contactSubject,
        changeRoute,
    ]);
    const recoveryToken = query.get("token");
    // RN03/RNF08: cadastro e consulta são exclusivos de administradores.
    const usersRoute =
        path === "/admin/usuarios" || path.startsWith("/admin/usuarios/");
    const adminOnly =
        usersRoute ||
        path === "/cadastro/administrador" ||
        path === "/conta-criada/admin";
    const adminBlocked =
        adminOnly &&
        (role !== "admin" ||
            (usersRoute &&
                !isMockAuthEnabled &&
                !localStorage.getItem("cafuringa-token")));
    useEffect(() => {
        if (adminBlocked) navigate("/admin/entrar");
    }, [adminBlocked, navigate]);
    // HU44 CA02: só consumidor autenticado abre o formulário de pré-reserva.
    const bookingExperienceId = parseBookingRoute(path);
    const bookingAccessState = bookingExperienceId
        ? bookingAccess({
              role,
              hasToken: !!localStorage.getItem("cafuringa-token"),
              mock: isMockAuthEnabled,
          })
        : null;
    useEffect(() => {
        if (!bookingExperienceId) return;
        if (bookingAccessState === "login")
            navigate(bookingLoginRoute(bookingExperienceId));
        if (bookingAccessState === "blocked") navigate("/conta");
    }, [bookingExperienceId, bookingAccessState, navigate]);
    const receivedBookingId = parseReceivedBookingRoute(path);
    const receivedDetailPath = path.startsWith(`${RECEIVED_BOOKINGS_ROUTE}/`);
    const producerBookingsPath =
        role === "producer" && path === RECEIVED_BOOKINGS_ROUTE;
    const receivedBookingsBlocked =
        (receivedDetailPath || producerBookingsPath) &&
        (role !== "producer" || !localStorage.getItem("cafuringa-token"));
    useEffect(() => {
        if (receivedBookingsBlocked) {
            navigate(
                role && role !== "producer" ? "/conta" : "/login/producer",
            );
        } else if (receivedDetailPath && !receivedBookingId) {
            navigate(RECEIVED_BOOKINGS_ROUTE);
        }
    }, [
        receivedBookingsBlocked,
        receivedDetailPath,
        receivedBookingId,
        role,
        navigate,
    ]);
    // HU45: lista (/reservas) e detalhe (/reservas/<id>) das pré-reservas.
    const bookingsRoute = path === "/reservas" || path.startsWith("/reservas/");
    const bookingDetailId = path.startsWith("/reservas/")
        ? decodeRouteSegment(path.split("/")[2])
        : undefined;
    // HU46: confirmação do cancelamento, exclusiva da consumidora.
    const bookingCancelRoute = /^\/reservas\/[^/]+\/cancelar$/.test(path);
    const bookingDetailPath = `/reservas/${path.split("/")[2] ?? ""}`;
    const cancelBlocked =
        bookingCancelRoute && role !== null && role !== "consumer";
    useEffect(() => {
        if (cancelBlocked) navigate(bookingDetailPath);
    }, [cancelBlocked, bookingDetailPath, navigate]);
    const fromNotifications = query.get("origem") === "notificacoes";
    const consultationId = fromNotifications
        ? parseBookingConsultationRoute(path)
        : null;
    const consultationRole = role === "consumer" || role === "producer";
    const consultationToken = localStorage.getItem("cafuringa-token");
    const producerConsultation =
        role === "producer" || query.get("perfil") === "producer";
    useEffect(() => {
        if (!consultationId || (consultationRole && consultationToken)) return;
        if (role === "admin") navigate("/admin/acesso");
        else
            navigate(
                bookingConsultationLoginRoute(
                    consultationId,
                    producerConsultation,
                ),
            );
    }, [
        consultationId,
        consultationRole,
        consultationToken,
        producerConsultation,
        role,
        navigate,
    ]);
    const needsProfileSelection =
        role === null &&
        (["/conta", "/notificacoes"].includes(path) ||
            (bookingsRoute && !consultationId));
    const screenPath = needsProfileSelection ? "/escolher-perfil" : path;
    const showProfileSelection = screenPath === "/escolher-perfil";
    const showLogin =
        (screenPath === "/entrar" || path.startsWith("/login/")) &&
        !(role && fromContact);
    const loginProfile =
        path === "/login/consumer" || fromContact ? "consumer" : "producer";
    const isAuthFlow =
        path === "/oferta-publicada" ||
        path.startsWith("/admin/") ||
        path === "/cadastro/administrador" ||
        path === "/conta-criada/admin" ||
        showProfileSelection ||
        showLogin ||
        path === "/cadastro/consumidor" ||
        path === "/conta-criada/consumer" ||
        path === "/conta-criada/producer" ||
        path === "/cadastro/trajetoria" ||
        path === "/recuperar-acesso" ||
        path === "/nova-senha" ||
        path === "/cadastro";
    const offerId = path.startsWith("/oferta/")
        ? path.split("/").filter(Boolean)[1]
        : undefined;
    const currentOffer = isMockAuthEnabled
        ? offers.find(
              (offer) =>
                  offer.id === offerId && offer.category.startsWith("Experi"),
          )
        : undefined;
    const productOfferId = offerId && !currentOffer ? offerId : undefined;
    const canViewContact = Boolean(
        role && localStorage.getItem("cafuringa-token"),
    );
    // HU39: o contato salvo no aparelho só existe na demonstração (sem API).
    // Com a API real, o contato vem do perfil público do responsável (RN07).
    // Enquanto o produtor de teste não informou um número na Conta, a
    // demonstração usa o telefone autorizado do perfil público fictício do
    // responsável, o mesmo das ofertas da demonstração.
    const demoContactUrl = (
        subject: string,
        producerId: string,
        context: NonNullable<Parameters<typeof whatsAppContactUrl>[2]>,
    ) => {
        if (!isMockAuthEnabled || !canViewContact) return undefined;
        if (!settings.whatsappNumber)
            return whatsAppContactUrl(
                demoPublicProfiles.find((profile) => profile.id === producerId)
                    ?.telefone,
                subject,
                context,
            );
        return isWhatsAppContactAvailable(
            settings.authorized,
            settings.whatsappNumber,
        )
            ? createWhatsAppUrl(settings.whatsappNumber, subject, context)
            : undefined;
    };

    const handleSignIn = (auth: AuthResult) => {
        signIn(auth);
        changeRoute(signInDestination(route, auth.user.role, contactSubject), {
            replace: true,
        });
    };

    const termsDialog = showTerms && (
        <TermsDialog onAccept={acceptTerms} onDecline={declineTerms} />
    );
    if (termsBlocked) {
        return (
            <div className="app-shell">
                <BrandHeader onHome={() => navigate("/explorar")} />
                {termsDialog}
                <main className="main-content">
                    <section className="login-page">
                        <h1>Aceite os termos para continuar</h1>
                        <button
                            type="button"
                            className="button button-orange"
                            onClick={() => setDeclinedTermsFor(null)}
                        >
                            Ler os termos
                        </button>
                        <a href="#/explorar">Voltar para Explorar</a>
                        <a href="#/conta">Minha conta</a>
                    </section>
                </main>
            </div>
        );
    }

    return (
        <div
            className={`app-shell ${isAuthFlow ? "auth-shell" : ""} ${path === "/explorar" || path === "/perfil" || path.startsWith("/produtor/") ? "public-profile-shell" : ""}`}
        >
            <BrandHeader
                onHome={() => navigate("/explorar")}
                showTermsLink={path === "/explorar" || path === "/conta"}
                onLogin={
                    path === "/explorar" && !role
                        ? () => navigate("/escolher-perfil")
                        : undefined
                }
            />
            {isMockAuthEnabled && (
                <DemoNavigation
                    role={role}
                    onNavigate={navigate}
                    onSignIn={signIn}
                    onSignOut={signOut}
                />
            )}
            {termsDialog}
            <main className="main-content">
                {path === "/termos" && (
                    <section className="login-page">
                        <h1>Termos de uso da Cafuringa Network</h1>
                        <TermsText />
                        {requiresTerms && (
                            <button
                                type="button"
                                className="button button-orange"
                                onClick={() => setDeclinedTermsFor(null)}
                            >
                                Revisar e aceitar os termos
                            </button>
                        )}
                    </section>
                )}
                {path === "/explorar" && (
                    <ExplorePage
                        onNavigate={navigate}
                        initialCategory={exploreCategory}
                        initialSearch={exploreSearch}
                        onCategoryChange={setExploreCategory}
                        onSearchChange={setExploreSearch}
                    />
                )}
                {path === "/buscar" && (
                    <SearchResultsPage
                        key={route}
                        initialTerm={query.get("q") ?? ""}
                        onNavigate={navigate}
                    />
                )}
                {usersRoute && !adminBlocked && (
                    <AdminUsersPage
                        key={path}
                        id={path.split("/")[3]}
                        onNavigate={navigate}
                        onUnauthorized={endAdminSession}
                    />
                )}
                {path === "/admin/acesso" && (
                    <AdminAccessPage
                        onNavigate={navigate}
                        authenticated={role === "admin"}
                    />
                )}
                {path === "/admin/entrar" && (
                    <AdminLoginPage onNavigate={navigate} onSignIn={signIn} />
                )}
                {path === "/cadastro/administrador" && !adminBlocked && (
                    <AdminSignupPage
                        createAccount={registerAdmin}
                        onNavigate={navigate}
                    />
                )}
                {path === "/conta-criada/admin" && !adminBlocked && (
                    <AdminSignupSuccessPage onNavigate={navigate} />
                )}
                {path === "/perfil" && (
                    <ProfilePage
                        contactUrl={demoContactUrl(
                            "Perfil de Dona Maria",
                            "demo-dona-maria",
                            { kind: "profile", route: "/perfil" },
                        )}
                        onNavigate={navigate}
                    />
                )}
                {path === "/catalogo" && (
                    <CatalogPage
                        offers={
                            canManageCatalog
                                ? catalogOffers.filter((offer) =>
                                      publishedProducts.some(
                                          (item) => item.id === offer.id,
                                      ),
                                  )
                                : catalogOffers
                        }
                        onNavigate={navigate}
                        canRegisterProduct={canManageCatalog && !!sessionToken}
                    />
                )}
                {isOfferRegisterRoute && !productBlocked && (
                    <ProductRegistrationPage
                        key="offer-registration"
                        initialCategory={
                            isExperienceRegisterRoute
                                ? "Experiência"
                                : "Produtos"
                        }
                        onNavigate={navigate}
                        onPublished={(product) => {
                            setPublishedProducts((previous) => [
                                ...previous.filter(
                                    (item) => item.id !== product.id,
                                ),
                                product,
                            ]);
                            navigate("/oferta-publicada");
                        }}
                    />
                )}
                {path === "/oferta-publicada" && published && (
                    <ProductPublishedPage
                        id={published.id}
                        experience={"valorPorPessoa" in published}
                        onNavigate={navigate}
                    />
                )}
                {path === "/experiencias" && (
                    <ProductCatalog
                        key="experiences"
                        category="Experiências"
                        onNavigate={navigate}
                    />
                )}
                {path === "/produtos" && (
                    <ProductCatalog key="products" onNavigate={navigate} />
                )}
                {currentOffer && (
                    <OfferDetailsPage
                        offer={currentOffer}
                        contactLoginSubject={
                            canViewContact
                                ? undefined
                                : `experiencia/${currentOffer.id}`
                        }
                        producerName="Jefferson Sooma"
                        producerRoute="/produtor/demo-jefferson"
                        backRoute={offerReturnRoute(route, "/catalogo")}
                        contactUrl={demoContactUrl(
                            currentOffer.title,
                            // Anfitrião das experiências de demonstração (listExperiences).
                            "demo-jefferson",
                            {
                                kind: "experience",
                                route: offerDetailsRoute(currentOffer.id, true),
                            },
                        )}
                        onNavigate={navigate}
                        onRequestBooking={
                            canRequestBooking(role)
                                ? () => navigate(bookingRoute(currentOffer.id))
                                : undefined
                        }
                    />
                )}
                {productOfferId && (
                    <ProductOfferDetails
                        key={route}
                        canViewContact={canViewContact}
                        bookingAvailable={canRequestBooking(role)}
                        scheduleEditorOwnerId={
                            role === "producer" && !requiresTerms
                                ? (userId ?? undefined)
                                : undefined
                        }
                        experience={query.get("tipo") === "experiencia"}
                        backPath={offerReturnRoute(
                            route,
                            query.get("tipo") === "experiencia"
                                ? "/experiencias"
                                : "/produtos",
                        )}
                        id={productOfferId}
                        onNavigate={navigate}
                    />
                )}
                {bookingExperienceId && bookingAccessState === "allowed" && (
                    <BookingRoutePage
                        key={bookingExperienceId}
                        experienceId={bookingExperienceId}
                        onBack={() =>
                            navigate(
                                experienceDetailsRoute(bookingExperienceId),
                            )
                        }
                        onSent={() => navigate(BOOKING_SENT_ROUTE)}
                    />
                )}
                {path === BOOKING_SENT_ROUTE && (
                    <BookingSentPage
                        onBack={() => navigate("/experiencias")}
                        onTrack={() => navigate(BOOKINGS_LIST_ROUTE)}
                        onContinue={() => navigate("/explorar")}
                    />
                )}
                {role === "consumer" && path === RECEIVED_BOOKINGS_ROUTE && (
                    <BookingNotificationsPage
                        onUpdatesLoaded={reportUpdates}
                        updates={updates}
                        key={userId}
                        onNavigate={navigate}
                    />
                )}
                {producerBookingsPath && !receivedBookingsBlocked && (
                    <ReceivedBookingsPage
                        key={userId}
                        bookings={received}
                        onBookingsLoaded={reportReceived}
                        onNavigate={navigate}
                    />
                )}
                {receivedBookingId && !receivedBookingsBlocked && (
                    <ReceivedBookingPage
                        key={`${userId}:${receivedBookingId}`}
                        id={receivedBookingId}
                        onNavigate={navigate}
                    />
                )}
                {showProfileSelection && (
                    <ConsumerProfileSelectionPage
                        onNavigate={(nextPath) => {
                            if (nextPath === "/admin/acesso") signOut();
                            navigate(nextPath);
                        }}
                    />
                )}
                {showLogin && (
                    <LoginPage
                        recovered={justRecovered}
                        fromContact={fromContact}
                        backPath={contactReturnRoute(contactSubject)}
                        profile={loginProfile}
                        registered={justRegistered}
                        onNavigate={navigate}
                        onSignIn={handleSignIn}
                    />
                )}
                {path === "/cadastro" && !lockedSignup && (
                    <RegisterPage
                        initialValues={signup.details ?? undefined}
                        initialFailure={signup.duplicate}
                        onNavigate={navigate}
                        onContinue={(values, version) => {
                            signup.start(values, version);
                            navigate("/cadastro/trajetoria");
                        }}
                    />
                )}
                {path === "/cadastro/trajetoria" && signup.details && (
                    <TrajectoryForm
                        signup
                        draft={signup.draft}
                        onChange={signup.setDraft}
                        onSubmit={signup.submit}
                        error={signup.error}
                        onBack={() => navigate("/cadastro")}
                        backDisabled={signup.created}
                    />
                )}
                {path === "/minha-trajetoria" && !trajectoryBlocked && (
                    <TrajectoryPage
                        onNavigate={navigate}
                        userId={userId}
                        focusContact={query.get("contato") === "1"}
                    />
                )}
                {bookingsRoute &&
                    (!consultationId ||
                        (consultationRole && consultationToken)) &&
                    !needsProfileSelection &&
                    (role === "consumer" || role === "producer" ? (
                        bookingCancelRoute && bookingDetailId ? (
                            role === "consumer" && (
                                <BookingCancelPage
                                    key={path}
                                    id={bookingDetailId}
                                    onNavigate={navigate}
                                />
                            )
                        ) : bookingDetailId ? (
                            role === "producer" ? (
                                <ReceivedBookingPage
                                    key={`${userId}:${bookingDetailId}`}
                                    id={bookingDetailId}
                                    backRoute={
                                        fromNotifications
                                            ? RECEIVED_BOOKINGS_ROUTE
                                            : BOOKINGS_LIST_ROUTE
                                    }
                                    onNavigate={navigate}
                                />
                            ) : (
                                <BookingDetailPage
                                    key={`${role}:${userId}:${path}`}
                                    id={bookingDetailId}
                                    role={role}
                                    fromNotifications={fromNotifications}
                                    onNavigate={navigate}
                                />
                            )
                        ) : (
                            <BookingsPage
                                key={role}
                                role={role}
                                onNavigate={navigate}
                            />
                        )
                    ) : (
                        <section className="booking-page">
                            <h1>Pré-reservas</h1>
                            <p>
                                O perfil de administradora não tem pré-reservas
                            </p>
                        </section>
                    ))}
                {path.startsWith("/produtor/") && (
                    <PublicTrajectoryPage
                        key={path}
                        canViewContact={canViewContact}
                        id={path.split("/")[2]}
                        onNavigate={navigate}
                        catalogView={query.get("catalogo") === "1"}
                        offerId={query.get("oferta") ?? undefined}
                    />
                )}

                {path === "/recuperar-acesso" && (
                    <RecoverAccessPage
                        onNavigate={navigate}
                        profile={recoveryProfile}
                        getDemoLink={
                            isMockAuthEnabled ? getMockRecoveryLink : undefined
                        }
                    />
                )}
                {path === "/nova-senha" && (
                    <ResetPasswordPage
                        token={recoveryToken}
                        onNavigate={navigate}
                    />
                )}

                {path === "/cadastro/consumidor" && (
                    <ConsumerSignupPage
                        createAccount={registerConsumer}
                        onNavigate={navigate}
                    />
                )}
                {path === "/conta-criada/consumer" && (
                    <ConsumerSignupSuccessPage onNavigate={navigate} />
                )}
                {path === "/conta-criada/producer" && (
                    <ProducerSignupSuccessPage
                        onNavigate={navigate}
                        authenticated={role === "producer"}
                    />
                )}
                {screenPath === "/conta" && (
                    <AccountPage
                        userId={userId}
                        role={role}
                        consumerName={consumerName}
                        onSaveConsumerName={saveConsumerName}
                        consumerEmail={email}
                        consumerCpf={cpf}
                        settings={settings}
                        draft={draft}
                        saved={saved}
                        onDraftChange={setDraft}
                        onSavedChange={setSaved}
                        onSaveContact={save}
                        onNavigate={navigate}
                        onSignOut={() => {
                            signOut();
                            navigate("/escolher-perfil");
                        }}
                    />
                )}
            </main>
            {!isAuthFlow && !receivedDetailPath && (
                <BottomNavigation
                    hasUnreadNotifications={hasUnread}
                    path={path}
                    role={role}
                    onNavigate={navigate}
                />
            )}
        </div>
    );
}

export default App;

// Mantém o segmento original quando a rota tem um escape inválido.
function decodeRouteSegment(segment: string): string {
    try {
        return decodeURIComponent(segment);
    } catch {
        return segment;
    }
}
