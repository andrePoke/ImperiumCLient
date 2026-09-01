export interface Produto {
  id: string;
  nome: string;
  descricao: string;
  preco: number;
  categoria: string;
  imagem: string;
  destaque?: boolean;
}

export interface CartItem {
  produto: Produto;
  quantity: number;
}

export type EntregaTipo = 'local' | 'sedex';
