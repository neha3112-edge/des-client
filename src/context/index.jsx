"use client";

import React from "react";
import { ThemeProvider } from "./Theme";
import { LayoutProvider } from "./Layout";
import { AuthProvider } from "./Auth";
import { ModalProvider } from "./ModalContext";

export { ThemeProvider, useTheme } from "./Theme";
export { LayoutProvider, useLayout } from "./Layout";
export { AuthProvider, useAuth } from "./Auth";
export { ModalProvider, useModal } from "./ModalContext";

export function AppProviders({ children }) {
  return (
    <ThemeProvider>
      <AuthProvider>
        <ModalProvider>
          <LayoutProvider>{children}</LayoutProvider>
        </ModalProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
