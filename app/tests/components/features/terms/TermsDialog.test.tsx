import { useState } from "react";
import {
    cleanup,
    fireEvent,
    render,
    screen,
    within,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, it, vi } from "vitest";
import { TermsDialog } from "@/features/terms/TermsDialog";

afterEach(cleanup);

it("dá foco ao texto, permite marcar pelo teclado e devolve o foco ao fechar", async () => {
    const onAccept = vi.fn();
    const user = userEvent.setup();

    function App() {
        const [open, setOpen] = useState(false);
        return (
            <>
                <button type="button" onClick={() => setOpen(true)}>
                    Ler os termos
                </button>
                {open && (
                    <TermsDialog
                        onAccept={onAccept}
                        onDecline={() => setOpen(false)}
                    />
                )}
            </>
        );
    }

    render(<App />);
    const trigger = screen.getByRole("button", { name: "Ler os termos" });
    await user.tab();
    expect(document.activeElement).toBe(trigger);
    await user.keyboard("{Enter}");
    const dialog = screen.getByRole("dialog");
    expect(document.activeElement).toBe(within(dialog).getByRole("region"));
    await user.tab();
    expect(document.activeElement).toBe(within(dialog).getByRole("link"));
    await user.tab();
    const confirmation = within(dialog).getByRole("checkbox");
    expect(document.activeElement).toBe(confirmation);
    await user.keyboard(" ");
    expect(confirmation).toHaveProperty("checked", true);

    fireEvent(dialog, new Event("cancel", { cancelable: true }));
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(document.activeElement).toBe(trigger);
    expect(onAccept).not.toHaveBeenCalled();
});
