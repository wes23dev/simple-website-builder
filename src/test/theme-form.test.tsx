import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ThemeForm } from "@/components/home/ThemeForm";

describe("Campo de tema", () => {
  it("preenche o tema ao escolher uma sugestão e envia o texto sem espaços extras", () => {
    const onStart = vi.fn();
    render(<ThemeForm onStart={onStart} isLoading={false} />);

    fireEvent.click(
      screen.getByRole("button", { name: "Um vilarejo onde as estrelas desapareceram" }),
    );
    const input = screen.getByLabelText("Qual história tá na sua cabeça?");
    fireEvent.change(input, { target: { value: "  Uma floresta de cartas  " } });
    fireEvent.click(screen.getByRole("button", { name: "Criar minha história" }));

    expect(onStart).toHaveBeenCalledExactlyOnceWith("Uma floresta de cartas");
  });

  it("não envia um tema vazio", () => {
    const onStart = vi.fn();
    render(<ThemeForm onStart={onStart} isLoading={false} />);

    fireEvent.click(screen.getByRole("button", { name: "Criar minha história" }));

    expect(onStart).not.toHaveBeenCalled();
    expect(screen.getByText("Conte um pouco sobre a história que você quer viver.")).toBeVisible();
  });

  it("impede cliques duplicados enquanto a primeira cena está carregando", () => {
    const onStart = vi.fn();
    render(<ThemeForm onStart={onStart} isLoading />);

    const submit = screen.getByRole("button", {
      name: "Criando sua história...",
    });
    expect(submit).toBeDisabled();
    fireEvent.click(submit);
    expect(onStart).not.toHaveBeenCalled();
  });
});
