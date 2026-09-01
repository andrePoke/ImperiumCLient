import { CartDrawer } from './cart-drawer';

export function Header() {
  return (
    <header className='sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-lg'>
      <div className='mx-auto flex h-16 max-w-6xl items-center justify-between px-4'>
        <a href='#' className='flex items-center gap-2 text-xl font-bold text-foreground'>
          <span className='text-2xl'>🛸</span>
          <span className='bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent'>Nebula Market</span>
        </a>
        <nav className='hidden items-center gap-6 text-sm text-muted-foreground md:flex'>
          <a href='#produtos' className='transition-colors hover:text-foreground'>Produtos</a>
          <a href='#entrega' className='transition-colors hover:text-foreground'>Entrega</a>
          <a href='#contato' className='transition-colors hover:text-foreground'>Contato</a>
        </nav>
        <CartDrawer />
      </div>
    </header>
  );
}
