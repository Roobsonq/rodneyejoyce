import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import WeddingDetails from "./pages/WeddingDetails";
import RSVP from "./pages/RSVP";
import GiftRegistry from "./pages/GiftRegistry";
import Confirmation from "./pages/Confirmation";

function Router() {
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/wedding-details"} component={WeddingDetails} />
      <Route path={"/rsvp"} component={RSVP} />
      <Route path={"/gifts"} component={GiftRegistry} />
      <Route path={"/confirmation"} component={Confirmation} />
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
