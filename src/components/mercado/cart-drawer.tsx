import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { useCart } from '@/hooks/use-cart';
import { calcularFrete } from '@/lib/frete';
import { ShoppingBag, X, MapPin, Truck, Trash2, Minus, Plus, CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/utils';

export function CartDrawer() {
  const { items, removeItem, updateQuantity, clearCart, total, totalItems } = useCart();
  const [open, setOpen] = useState(false);
  const [cep, setCep] = useState('');
  const [entrega, setEntrega] = useState<'local' | 'sedex'>('local');
  const [pedidoConfirmado, setPedidoConfirmado] = useState(false);

  const pesoTotal = items.reduce((s, i) => s + i.quantity * 0.3, 0);

  const frete =
    entrega === 'local'
      ? { valor: total >= 150 ? 0 : 6, prazo: 1 as const }
      : calcularFrete(cep, pesoTotal, total);

  const cepNumerico = cep.replace(/\D/g, '');
  const freteValido = entrega === 'local' || cepNumerico.length === 8;
  const totalComFrete = total + (freteValido ? frete.valor : 0);

  function handleCepChange(value: string) {
    const digits = value.replace(/\D/g, '').slice(0, 8);
    setCep(digits.length > 5 ? `${digits.slice(0, 5)}-${digits.slice(5)}` : digits);
  }

  return (
    <>
      <Button
        variant='ghost'
        size='icon'
        className='relative text-foreground'
        onClick={() => setOpen(true)}
        aria-label='Abrir carrinho'
      >
        <ShoppingBag className='h-5 w-5' />
        {totalItems > 0 && (
          <span className='absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground'>
            {totalItems}
          </span>
        )}
      </Button>

      {open && (
        <div
          className='fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm'
          onClick={() => setOpen(false)}
        >
          <div
            className='h-full w-full max-w-md overflow-y-auto border-l border-border bg-background p-6 shadow-2xl'
            onClick={(e) => e.stopPropagation()}
          >
            <div className='flex items-center justify-between'>
              <h2 className='text-2xl font-bold text-foreground'>Seu carrinho</h2>
              <Button variant='ghost' size='icon' onClick={() => setOpen(false)}>
                <X className='h-5 w-5' />
              </Button>
            </div>

            {pedidoConfirmado ? (
              <div className='flex h-full flex-col items-center justify-center pt-20 text-center'>
                <CheckCircle2 className='h-16 w-16 text-primary' />
                <h3 className='mt-4 text-2xl font-bold text-foreground'>Pedido confirmado!</h3>
                <p className='mt-2 text-muted-foreground'>
                  Código <strong className='text-primary'>#NEBULA-{Math.floor(1000 + Math.random() * 9000)}</strong>
                </p>
                <Button className='mt-6' onClick={() => { setPedidoConfirmado(false); setOpen(false); }}>
                  Continuar comprando
                </Button>
              </div>
            ) : items.length === 0 ? (
              <div className='flex h-full flex-col items-center justify-center text-muted-foreground'>
                <ShoppingBag className='h-16 w-16 opacity-40' />
                <p className='mt-4 text-lg'>Seu carrinho está vazio</p>
              </div>
            ) : (
              <>
                <div className='mt-4 space-y-3'>
                  {items.map((item) => (
                    <div key={item.produto.id} className='flex items-center gap-3 rounded-xl border border-border/60 bg-card/50 p-3'>
                      <span className='text-3xl'>{item.produto.imagem}</span>
                      <div className='flex-1'>
                        <p className='font-semibold text-foreground'>{item.produto.nome}</p>
                        <p className='text-sm text-muted-foreground'>
                          {item.produto.preco.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                        </p>
                      </div>
                      <div className='flex items-center gap-1'>
                        <Button variant='outline' size='icon' className='h-7 w-7' onClick={() => updateQuantity(item.produto.id, item.quantity - 1)}>
                          <Minus className='h-3 w-3' />
                        </Button>
                        <span className='w-6 text-center text-sm'>{item.quantity}</span>
                        <Button variant='outline' size='icon' className='h-7 w-7' onClick={() => updateQuantity(item.produto.id, item.quantity + 1)}>
                          <Plus className='h-3 w-3' />
                        </Button>
                      </div>
                      <Button variant='ghost' size='icon' className='text-destructive' onClick={() => removeItem(item.produto.id)}>
                        <Trash2 className='h-4 w-4' />
                      </Button>
                    </div>
                  ))}
                </div>

                <div className='mt-6 rounded-xl border border-border/60 bg-card/50 p-4'>
                  <h3 className='font-semibold text-foreground'>Opções de entrega</h3>
                  <div className='mt-3 grid grid-cols-2 gap-2'>
                    <button
                      type='button'
                      className={cn(
                        'flex flex-col items-center rounded-lg border p-3 transition-all',
                        entrega === 'local'
                          ? 'border-primary bg-primary/10 text-primary'
                          : 'border-border hover:border-primary/50',
                      )}
                      onClick={() => setEntrega('local')}
                    >
                      <MapPin className='mb-1 h-5 w-5' />
                      <span className='text-sm font-medium'>Na cidade</span>
                      <span className='text-xs text-muted-foreground'>R$ 6,00</span>
                    </button>
                    <button
                      type='button'
                      className={cn(
                        'flex flex-col items-center rounded-lg border p-3 transition-all',
                        entrega === 'sedex'
                          ? 'border-primary bg-primary/10 text-primary'
                          : 'border-border hover:border-primary/50',
                      )}
                      onClick={() => setEntrega('sedex')}
                    >
                      <Truck className='mb-1 h-5 w-5' />
                      <span className='text-sm font-medium'>Sedex</span>
                      <span className='text-xs text-muted-foreground'>Calcular pelo CEP</span>
                    </button>
                  </div>

                  {entrega === 'sedex' && (
                    <div className='mt-3'>
                      <label className='text-sm text-muted-foreground'>CEP de destino</label>
                      <Input
                        placeholder='00000-000'
                        className='mt-1'
                        value={cep}
                        onChange={(e) => handleCepChange(e.target.value)}
                        inputMode='numeric'
                      />
                      {freteValido && (
                        <div className='mt-3 flex items-center justify-between rounded-lg bg-background/50 p-3 text-sm'>
                          <span className='text-muted-foreground'>Sedex estimado</span>
                          <span className='font-semibold text-primary'>
                            {frete.valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                          </span>
                          <Badge className='bg-secondary text-secondary-foreground'>{frete.prazo} dia(s)</Badge>
                        </div>
                      )}
                      {!freteValido && (
                        <p className='mt-2 text-xs text-muted-foreground'>Digite um CEP válido para calcular o frete.</p>
                      )}
                    </div>
                  )}

                  {entrega === 'local' && total < 150 && (
                    <p className='mt-3 text-xs text-muted-foreground'>
                      Frete grátis na cidade para pedidos acima de R$ 150,00. Faltam{' '}
                      <strong className='text-primary'>
                        {(150 - total).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                      </strong>
                      .
                    </p>
                  )}
                  {entrega === 'local' && total >= 150 && (
                    <p className='mt-3 text-xs font-medium text-primary'>Você ganhou frete grátis! 🎉</p>
                  )}
                </div>

                <div className='mt-4 space-y-2 border-t border-border pt-4'>
                  <div className='flex justify-between text-sm text-muted-foreground'>
                    <span>Subtotal</span>
                    <span>{total.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</span>
                  </div>
                  <div className='flex justify-between text-sm text-muted-foreground'>
                    <span>Frete</span>
                    <span>
                      {freteValido
                        ? frete.valor === 0
                          ? 'Grátis'
                          : frete.valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
                        : '—'}
                    </span>
                  </div>
                  <div className='flex justify-between text-lg font-bold text-foreground'>
                    <span>Total</span>
                    <span>{totalComFrete.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</span>
                  </div>
                </div>

                <Button
                  className='mt-4 w-full bg-gradient-to-r from-primary to-primary/70 font-semibold text-primary-foreground shadow-[0_0_20px_rgba(56,189,248,0.3)]'
                  disabled={!freteValido}
                  onClick={() => {
                    setPedidoConfirmado(true);
                    clearCart();
                  }}
                >
                  Confirmar pedido
                </Button>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
