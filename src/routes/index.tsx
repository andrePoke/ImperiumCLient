import { createFileRoute } from '@tanstack/react-router';
import { Header } from '@/components/mercado/header';
import { ProductCard } from '@/components/mercado/product-card';
import { produtos } from '@/lib/mercado-data';
import { useCart } from '@/hooks/use-cart';
import { Badge } from '@/components/ui/badge';
import { Truck, MapPin, Sparkles, ArrowRight } from 'lucide-react';

export const Route = createFileRoute('/')({
  component: HomePage,
});

function HomePage() {
  const { addItem } = useCart();

  return (
    <div className='min-h-screen bg-background text-foreground'>
      <div className='pointer-events-none fixed inset-0 bg-grid' />
      <div className='relative'>
        <Header />

        <main>
          <section className='relative mx-auto flex max-w-6xl flex-col items-center px-4 pb-16 pt-20 text-center'>
            <Badge className='mb-6 border border-primary/30 bg-primary/20 px-4 py-1.5 text-sm text-primary hover:bg-primary/20'>
              <Sparkles className='mr-1 h-4 w-4' />
              Rede exclusiva
            </Badge>
            <h1 className='max-w-3xl text-5xl font-black leading-tight text-glow md:text-7xl'>
              <span className='bg-gradient-to-r from-primary via-cyan-400 to-primary bg-clip-text text-transparent'>
                O futuro do mercado
              </span>
              <br />
              na sua porta
            </h1>
            <p className='mt-6 max-w-2xl text-lg text-muted-foreground'>
              Produtos frescos, tecnologia e entregas inteligentes. Peça online e receba em casa — na cidade ou em qualquer lugar do Brasil via Sedex.
            </p>
            <a
              href='#produtos'
              className='mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-primary/70 px-8 py-4 font-semibold text-primary-foreground shadow-[0_0_30px_rgba(56,189,248,0.3)] transition-all hover:scale-105'
            >
              Explorar produtos
              <ArrowRight className='h-5 w-5' />
            </a>
          </section>

          <section className='mx-auto grid max-w-6xl grid-cols-1 gap-4 px-4 py-12 md:grid-cols-3'>
            {[
              { icon: <Truck className='h-6 w-6' />, title: 'Entrega rápida', desc: 'Na cidade em até 1 dia útil.' },
              { icon: <MapPin className='h-6 w-6' />, title: 'Frete em todo Brasil', desc: 'Sedex com cálculo automático pelo CEP.' },
              { icon: <Sparkles className='h-6 w-6' />, title: 'Produtos de qualidade', desc: 'Selecionados pela nossa equipe.' },
            ].map((f) => (
              <div key={f.title} className='rounded-2xl border border-border/60 bg-card/50 p-6 backdrop-blur transition-colors hover:border-primary/40'>
                <div className='mb-3 inline-flex rounded-lg bg-primary/10 p-3 text-primary'>{f.icon}</div>
                <h3 className='text-lg font-bold'>{f.title}</h3>
                <p className='mt-2 text-sm text-muted-foreground'>{f.desc}</p>
              </div>
            ))}
          </section>

          <section id='produtos' className='mx-auto max-w-6xl px-4 py-12'>
            <div className='mb-8 flex items-end justify-between'>
              <div>
                <h2 className='text-3xl font-bold'>Nossos produtos</h2>
                <p className='mt-2 text-muted-foreground'>Toque para adicionar ao carrinho</p>
              </div>
            </div>
            <div className='grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3'>
              {produtos.map((produto) => (
                <ProductCard key={produto.id} produto={produto} onAdd={addItem} />
              ))}
            </div>
          </section>

          <section id='entrega' className='border-y border-border/60 bg-card/30 py-16'>
            <div className='mx-auto max-w-4xl px-4 text-center'>
              <h2 className='text-3xl font-bold'>Entrega inteligente</h2>
              <p className='mt-4 text-muted-foreground'>
                Na cidade: taxa de R$ 6,00 — grátis em pedidos acima de R$ 150,00.
                <br />
                Para outras cidades: Sedex com preço calculado automaticamente no fechamento do pedido.
              </p>
            </div>
          </section>

          <section id='contato' className='mx-auto max-w-4xl px-4 py-16 text-center'>
            <h2 className='text-3xl font-bold'>Fale com a gente</h2>
            <p className='mt-4 text-muted-foreground'>WhatsApp (11) 99999-0000 • contato@nebulamarket.com.br</p>
          </section>
        </main>

        <footer className='border-t border-border/60 py-8 text-center text-sm text-muted-foreground'>
          © {new Date().getFullYear()} Nebula Market — mercado do futuro.
        </footer>
      </div>
    </div>
  );
}
