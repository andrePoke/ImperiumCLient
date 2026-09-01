import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ShoppingBag } from 'lucide-react';
import type { Produto } from '@/lib/types';

interface ProductCardProps {
  produto: Produto;
  onAdd: (produto: Produto) => void;
}

export function ProductCard({ produto, onAdd }: ProductCardProps) {
  return (
    <Card className='group relative overflow-hidden border-border/60 bg-card/50 backdrop-blur transition-all hover:border-primary/40 hover:bg-card/80 hover:shadow-[0_0_30px_rgba(56,189,248,0.15)]'>
      <CardHeader className='items-center pt-8'>
        <div className='text-6xl transition-transform duration-300 group-hover:scale-110'>{produto.imagem}</div>
        <CardTitle className='text-lg font-bold text-foreground'>{produto.nome}</CardTitle>
      </CardHeader>
      <CardContent className='text-center'>
        <p className='text-sm text-muted-foreground'>{produto.descricao}</p>
        <div className='mt-4 flex items-center justify-center gap-2'>
          <span className='text-glow text-2xl font-bold text-primary'>
            {produto.preco.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
          </span>
          {produto.destaque && <Badge className='bg-primary/20 text-primary'>Destaque</Badge>}
        </div>
      </CardContent>
      <CardFooter className='justify-center p-4'>
        <Button
          onClick={() => onAdd(produto)}
          className='w-full bg-gradient-to-r from-primary/80 to-primary font-semibold text-primary-foreground'
        >
          <ShoppingBag className='mr-2 h-4 w-4' />
          Adicionar
        </Button>
      </CardFooter>
    </Card>
  );
}
