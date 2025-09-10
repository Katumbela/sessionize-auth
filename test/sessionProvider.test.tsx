 
import { render, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom";
import { AuthProvider } from "../src";

// Exemplo de componente simples para ser renderizado
const ChildComponent = () => <div>Conteúdo Protegido</div>;

describe("AuthProvider", () => {
  it("deve renderizar os children quando configurado corretamente", () => {
    const { getByText } = render(
      <AuthProvider config={{ storageType: 'localStorage' }}>
        <ChildComponent />
      </AuthProvider>
    );
    expect(getByText("Conteúdo Protegido")).toBeInTheDocument();
  });

  it("deve aceitar configurações customizadas", () => {
    const customConfig = {
      storageType: 'sessionStorage' as const,
      redirectPath: '/custom-login',
      returnToParam: 'returnTo'
    };

    const { getByText } = render(
      <AuthProvider config={customConfig}>
        <ChildComponent />
      </AuthProvider>
    );
    expect(getByText("Conteúdo Protegido")).toBeInTheDocument();
  });
});
