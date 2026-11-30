import { Header } from "./Header";
import { Footer } from "./Footer";

export function AppShell({ children }) { return <div className="min-h-screen"><Header /><main id="conteudo">{children}</main><Footer /></div>; }
