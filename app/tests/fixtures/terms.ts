import { screen, within } from "@testing-library/react";
import type userEvent from "@testing-library/user-event";

export async function acceptOpenTerms(
    user: ReturnType<typeof userEvent.setup>,
) {
    const dialog = await screen.findByRole("dialog", {
        name: "Termos de uso da Cafuringa Network",
    });
    await user.click(within(dialog).getByRole("checkbox"));
    await user.click(
        within(dialog).getByRole("button", { name: "Aceitar e continuar" }),
    );
}
