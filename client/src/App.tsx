/* Stitch reference fidelity: route map for the supplied Home, Rooms, Pent Suite, Dining, Events, Services, About/Location, and Contact screens. */

import { Route, Switch } from "wouter";
import { TooltipProvider } from "@/components/ui/tooltip";
import ErrorBoundary from "@/components/ErrorBoundary";
import { ThemeProvider } from "@/contexts/ThemeContext";
import {
  AboutLocationPage,
  ContactPage,
  DiningPage,
  EventsPage,
  Home,
  PentSuitePage,
  RoomsPage,
  ServicesPage,
} from "@/pages/HotelPages";
import NotFound from "@/pages/NotFound";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/rooms" component={RoomsPage} />
      <Route path="/rooms/pent-suite" component={PentSuitePage} />
      <Route path="/restaurant-and-bar" component={DiningPage} />
      <Route path="/weddings-and-events" component={EventsPage} />
      <Route path="/services" component={ServicesPage} />
      <Route path="/about-location" component={AboutLocationPage} />
      <Route path="/contact" component={ContactPage} />
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="dark">
        <TooltipProvider>
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

