import React from "react";
import { Redirect, Route, Switch, useLocation } from "wouter";
import { ThemeProvider, Toaster, TooltipProvider } from "tuxui";

import { TopNav } from "./components/TopNav";
import { NavContext } from "./components/DocsLayout";
import { Home } from "./pages/home";
import { GettingStarted } from "./pages/docs/getting-started";
import { Theming } from "./pages/docs/theming";
import { ComponentPage, ComponentsIndex } from "./pages/docs/components";
import NotFound from "./pages/not-found";

/** Reset scroll on navigation, or jump to the #hash if there is one. */
function ScrollManager() {
  const [location] = useLocation();
  React.useEffect(() => {
    const hash = window.location.hash.slice(1);
    const el = hash ? document.getElementById(hash) : null;
    if (el) el.scrollIntoView();
    else window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [location]);
  return null;
}

export default function App() {
  const [navOpen, setNavOpen] = React.useState(false);
  const [location] = useLocation();

  React.useEffect(() => setNavOpen(false), [location]);

  return (
    <ThemeProvider>
      <TooltipProvider delayDuration={200}>
        <NavContext.Provider value={{ open: navOpen, setOpen: setNavOpen }}>
          <ScrollManager />
          <div className="flex min-h-dvh flex-col">
            <TopNav menuOpen={navOpen} onMenuToggle={() => setNavOpen((o) => !o)} />
            <Switch>
              <Route path="/" component={Home} />
              <Route path="/docs">
                <Redirect to="/docs/getting-started" />
              </Route>
              <Route path="/docs/getting-started" component={GettingStarted} />
              <Route path="/docs/theming" component={Theming} />
              <Route path="/docs/components" component={ComponentsIndex} />
              <Route path="/docs/components/:slug" component={ComponentPage} />
              <Route component={NotFound} />
            </Switch>
          </div>
        </NavContext.Provider>
      </TooltipProvider>
      <Toaster position="bottom-right" />
    </ThemeProvider>
  );
}
