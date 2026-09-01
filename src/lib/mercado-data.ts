import type { Produto } from './types';

export const produtos: Produto[] = [
  { id: '1', nome: 'Maçãs Orgânicas', descricao: '1kg de maçãs selecionadas', preco: 8.99, categoria: 'Hortifruti', imagem: '🍎', destaque: true },
  { id: '2', nome: 'Café Especial', descricao: 'Pacote 500g grãos selecionados', preco: 24.9, categoria: 'Mercearia', imagem: '☕', destaque: true },
  { id: '3', nome: 'Pão Artesanal', descricao: 'Pão de fermentação natural 400g', preco: 12.5, categoria: 'Padaria', imagem: '🍞' },
  { id: '4', nome: 'Leite Integral', descricao: 'Caixa 1L', preco: 5.8, categoria: 'Laticínios', imagem: '🥛' },
  { id: '5', nome: 'Queijo Minas', descricao: '500g', preco: 32.9, categoria: 'Laticínios', imagem: '🧀', destaque: true },
  { id: '6', nome: 'Tomate Italiano', descricao: '1kg', preco: 9.9, categoria: 'Hortifruti', imagem: '🍅' },
  { id: '7', nome: 'Arroz Integral', descricao: 'Pacote 5kg', preco: 28.9, categoria: 'Mercearia', imagem: '🍚' },
  { id: '8', nome: 'Peito de Frango', descricao: '1kg resfriado', preco: 19.9, categoria: 'Açougue', imagem: '🍗' },
  { id: '9', nome: 'Suco de Laranja', descricao: 'Garrafa 1L', preco: 10.9, categoria: 'Bebidas', imagem: '🍊' },
];
