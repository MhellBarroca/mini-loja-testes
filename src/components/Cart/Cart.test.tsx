import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Cart } from './Cart'
import { mockCartItems } from '../../data/products'

/**
 * Exercício 2 — Cart
 *
 * Nível de dificuldade: Avançado (scaffolding mínimo)
 * Apenas as descrições estão prontas. Você escreve tudo: render, queries e assertions.
 *
 * Conceitos praticados:
 *  - render() com props complexas
 *  - Queries semânticas
 *  - Verificação de estado calculado (total)
 *  - Assertions negativas
 *  - Mock functions + toHaveBeenCalledWith()
 *
 * Dados úteis (mockCartItems):
 *  - Camiseta Básica  → R$ 49,90 × 2 = R$ 99,80
 *  - Tênis Esportivo  → R$ 199,90 × 1 = R$ 199,90
 *  - Total esperado   → R$ 299,70
 */

describe('Cart', () => {
  it('exibe a mensagem "Seu carrinho está vazio" quando não há itens', () => {
    // items={[]} passa uma lista vazia — o Cart exibe a mensagem de vazio
    // onRemove recebe jest.fn() porque o componente exige a prop, mas não será chamado aqui
    render(<Cart items={[]} onRemove={jest.fn()} />)

    const mensagemVazio = screen.getByText('Seu carrinho está vazio')

    expect(mensagemVazio).toBeInTheDocument()
  })

  it('renderiza todos os itens do carrinho', () => {
    // mockCartItems contém: Camiseta Básica e Tênis Esportivo
    render(<Cart items={mockCartItems} onRemove={jest.fn()} />)

    // Verifica que os nomes dos dois produtos aparecem na tela
    expect(screen.getByText('Camiseta Básica')).toBeInTheDocument()
    expect(screen.getByText('Tênis Esportivo')).toBeInTheDocument()
  })

  it('exibe o total correto somando os itens', () => {
    render(<Cart items={mockCartItems} onRemove={jest.fn()} />)

    // O Cart exibe "Total: R$\xa0299,70"
    // \xa0 é o espaço especial entre R$ e o número
    // A regex /R\$\xa0299,70/ encontra esse texto em qualquer parte da tela
    const totalNaTela = screen.getByText(/299,70/)

    expect(totalNaTela).toBeInTheDocument()
  })

  it('chama onRemove com o id correto ao clicar em "Remover"', async () => {
    const onRemove = jest.fn()
    render(<Cart items={mockCartItems} onRemove={onRemove} />)

    // getAllByRole retorna um array quando há mais de um botão com o mesmo nome
    // índice [0] = primeiro botão Remover = Camiseta Básica
    const botoesRemover = screen.getAllByRole('button', { name: /remover/i })
    await userEvent.click(botoesRemover[0])

    // Verifica que onRemove foi chamado com o id do primeiro item
    expect(onRemove).toHaveBeenCalledWith(mockCartItems[0].product.id)
  })

  it('não exibe o total quando o carrinho está vazio', () => {
    render(<Cart items={[]} onRemove={jest.fn()} />)

    // queryByText retorna null se não encontrar — ideal para assertions negativas
    const totalNaTela = screen.queryByText(/total/i)

    // Verificação negativa: o total NÃO deve aparecer com carrinho vazio
    expect(totalNaTela).not.toBeInTheDocument()
  })
})