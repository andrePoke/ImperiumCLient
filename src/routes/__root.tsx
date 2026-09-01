import { createRootRoute, Outlet, HeadContent, Scripts } from '@tanstack/react-router';
import { CartProvider } from '@/hooks/use-cart';

export const Route = createRootRoute({
  component: RootComponent,
});

function RootComponent() {
  return (
    <>
      <CartProvider>
        <Outlet />
      </CartProvider>
      <HeadContent />
      <Scripts />
    </>
  );
}
