"use client";

import { SessionProvider } from "next-auth/react";
import * as Toast from "@radix-ui/react-toast";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <Toast.Provider swipeDirection="right" duration={5000}>
        {children}
        <Toast.Viewport className="fixed bottom-4 right-4 z-[100] flex w-96 max-w-[calc(100vw-2rem)] flex-col gap-2 outline-none" />
      </Toast.Provider>
    </SessionProvider>
  );
}
