import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ProductCard } from './ProductCard'
import { mockProduct, mockOutOfStockProduct } from '../../data/products'

/**
 * Exercício 1 — ProductCard
 *
 * Nível de dificuldade: Intermediário (scaffolding parcial)
 * O render() já está feito em alguns casos. Você escreve as queries e assertions.
 *
 * Conceitos praticados:
 *  - screen.getByRole / screen.getByText
 *  - toBeInTheDocument()
 *  - Assertions negativas (.not.)
 *  - userEvent.click()
 *  - toHaveBeenCalledWith()
 *  - toBeDisabled()
 */

describe('ProductCard', () => {
  it('renderiza o nome do produto', () => {
    render(<ProductCard product={mockProduct} onAddToCart={jest.fn()} />)

    // getByText encontra qualquer elemento que contenha esse texto na tela
    // mockProduct.name é "Camiseta Básica"
    const nomeDoProduto = screen.getByText(mockProduct.name)

    // Verifica se ele realmente está na tela
    expect(nomeDoProduto).toBeInTheDocument()
  })

  it('renderiza o preço formatado em reais (R$)', () => {
    render(<ProductCard product={mockProduct} onAddToCart={jest.fn()} />)

    // \xa0 é um espaço especial que o navegador coloca entre R$ e o número
    // Sem esse \xa0 o teste não encontra o elemento
    const precoDoProduto = screen.getByText(/R\$\s*49,90/)

    expect(precoDoProduto).toBeInTheDocument()
  })

  it('exibe o badge "Esgotado" quando o produto está fora de estoque', () => {
    render(<ProductCard product={mockOutOfStockProduct} onAddToCart={jest.fn()} />)

    // mockOutOfStockProduct tem inStock: false
    // O componente exibe <span>Esgotado</span> nesse caso
    const badgeEsgotado = screen.getByText('Esgotado')

    expect(badgeEsgotado).toBeInTheDocument()
  })

  it('não exibe o badge "Esgotado" quando o produto está em estoque', () => {
    render(<ProductCard product={mockProduct} onAddToCart={jest.fn()} />)

    // queryByText retorna null se não encontrar — usamos ele para testes negativos
    // getByText lançaria um erro se não encontrasse, o que atrapalharia o teste
    const badgeEsgotado = screen.queryByText('Esgotado')
  
    // .not. inverte a verificação: estamos dizendo que NÃO deve estar na tela
    expect(badgeEsgotado).not.toBeInTheDocument()
  })

  it('chama onAddToCart com o id correto ao clicar no botão', async () => {
    const onAddToCart = jest.fn()
    render(<ProductCard product={mockProduct} onAddToCart={onAddToCart} />)

    // getByRole('button') encontra o botão pelo papel semântico e pelo texto
    const botaoAdicionar = screen.getByRole('button', { name: /adicionar ao carrinho/i })

    // userEvent.click simula o clique real do usuário
    await userEvent.click(botaoAdicionar)

    // Verifica que a função foi chamada com o id correto
    expect(onAddToCart).toHaveBeenCalledWith(mockProduct.id)
  })

  it('o botão fica desabilitado quando o produto está fora de estoque', () => {
    render(<ProductCard product={mockOutOfStockProduct} onAddToCart={jest.fn()} />)

    // getByRole('button') com name encontra o botão pelo texto que ele exibe
    const botaoAdicionar = screen.getByRole('button', { name: /adicionar ao carrinho/i })

    // toBeDisabled() verifica que o atributo disabled está presente no botão
    expect(botaoAdicionar).toBeDisabled()
  })
})