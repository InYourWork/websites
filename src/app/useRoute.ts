// Reactive hash-router hook. The imperative router in ../router.ts stays the
// source of truth for parsing/formatting; this hook just re-renders a component
// whenever the route changes so React owns the "which page is mounted" decision.
import { useEffect, useState } from 'react';
import { parseHash, type Route } from '../router';

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() => parseHash(window.location.hash));
  useEffect(() => {
    const onChange = () => setRoute(parseHash(window.location.hash));
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return route;
}
