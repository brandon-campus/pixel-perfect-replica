import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Outlet, Link, createRootRouteWithContext, useRouter, HeadContent, Scripts, type ErrorComponentProps } from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import { Toaster } from "sonner";
import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <p className="hand-note">Acá no hay mesa...</p>
        <h1 className="mt-3 text-7xl font-extrabold tracking-[-0.07em]">404</h1>
        <h2 className="mt-4 text-xl font-bold">No encontramos esta página</h2>
        <p className="mt-2 text-sm text-muted-foreground">Capaz se mudó. Volvé al inicio y encontrá tu próximo lugar para trabajar.</p>
        <Link to="/" className="mt-6 inline-flex h-12 items-center rounded-full bg-primary px-6 text-sm font-bold text-primary-foreground">Volver al inicio</Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => { reportLovableError(error, { boundary: "tanstack_root_error_component" }); }, [error]);
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-bold tracking-tight">Se nos enfrió el café</h1>
        <p className="mt-2 text-sm text-muted-foreground">Algo no salió como esperábamos. Podés intentar de nuevo o volver al inicio.</p>
        <div className="mt-6 flex justify-center gap-2">
          <button onClick={() => { router.invalidate(); reset(); }} className="h-11 rounded-full bg-primary px-5 text-sm font-bold text-primary-foreground">Probar de nuevo</button>
          <a href="/" className="inline-flex h-11 items-center rounded-full border border-input px-5 text-sm font-bold">Ir al inicio</a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Coworks Coffee · Tu lugar para trabajar en CABA" },
      { name: "description", content: "Encontrá cafeterías y coworkings con enchufes, buen wifi y lugar para trabajar en Buenos Aires." },
      { name: "author", content: "Coworks Coffee" },
      { property: "og:title", content: "Coworks Coffee" },
      { property: "og:description", content: "Salí de tu casa sabiendo que vas a poder trabajar." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "theme-color", content: "#F7F1E8" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Caveat:wght@500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" },
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return <html lang="es"><head><HeadContent /></head><body>{children}<Toaster position="top-center" richColors /><Scripts /></body></html>;
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return <QueryClientProvider client={queryClient}><Outlet /></QueryClientProvider>;
}
