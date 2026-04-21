import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { CheckoutForm } from './CheckoutForm'

/**
 * Exercício 3 — CheckoutForm
 *
 * Nível de dificuldade: Misto
 * Alguns casos têm o render() ou parte da interação prontos.
 * Outros estão completamente em branco.
 *
 * Conceitos praticados:
 *  - getByLabelText / getByRole
 *  - userEvent.type() para preencher campos
 *  - Validação de formulário (erros)
 *  - toHaveBeenCalledWith() com dados do formulário
 *  - not.toHaveBeenCalled()
 */

describe('CheckoutForm', () => {
  it('renderiza todos os campos do formulário', () => {
    render(<CheckoutForm onSubmit={jest.fn()} />)

    // getByLabelText encontra o input pela sua <label>
    // O componente tem <label htmlFor="nome">Nome</label> + <input id="nome" />
    const campoNome = screen.getByLabelText('Nome')
    const campoEmail = screen.getByLabelText('E-mail')
    const campoCep = screen.getByLabelText('CEP')

    expect(campoNome).toBeInTheDocument()
    expect(campoEmail).toBeInTheDocument()
    expect(campoCep).toBeInTheDocument()
  })

  it('exibe erro quando o nome está vazio ao tentar submeter', async () => {
    const onSubmit = jest.fn()
    render(<CheckoutForm onSubmit={onSubmit} />)

    // Clica em Finalizar sem preencher nenhum campo
    await userEvent.click(screen.getByRole('button', { name: /finalizar/i }))

    // O componente exibe <span role="alert">Nome é obrigatório</span>
    const erroNome = screen.getByText('Nome é obrigatório')

    expect(erroNome).toBeInTheDocument()
  })

  it('exibe erro quando o e-mail é inválido', async () => {
    render(<CheckoutForm onSubmit={jest.fn()} />)

    // userEvent.type() simula a digitação letra por letra
    await userEvent.type(screen.getByLabelText('E-mail'), 'nao-é-email')

    await userEvent.click(screen.getByRole('button', { name: /finalizar/i }))

    const erroEmail = screen.getByText('E-mail inválido')

    expect(erroEmail).toBeInTheDocument()
  })

  it('exibe erro quando o CEP tem menos de 8 dígitos', async () => {
    render(<CheckoutForm onSubmit={jest.fn()} />)

    // Digitamos um CEP incompleto para provocar o erro
    await userEvent.type(screen.getByLabelText('CEP'), '1234')

    await userEvent.click(screen.getByRole('button', { name: /finalizar/i }))

    const erroCep = screen.getByText('CEP deve ter 8 dígitos')

    expect(erroCep).toBeInTheDocument()
  })

  it('chama onSubmit com os dados corretos quando o formulário é válido', async () => {
    const onSubmit = jest.fn()
    render(<CheckoutForm onSubmit={onSubmit} />)

    // Preenchemos todos os campos com dados válidos
    await userEvent.type(screen.getByLabelText('Nome'), 'João Silva')
    await userEvent.type(screen.getByLabelText('E-mail'), 'joao@email.com')
    await userEvent.type(screen.getByLabelText('CEP'), '12345678')

    await userEvent.click(screen.getByRole('button', { name: /finalizar/i }))

    // expect.objectContaining verifica se o objeto tem pelo menos essas propriedades
    expect(onSubmit).toHaveBeenCalledWith(
      expect.objectContaining({
        nome: 'João Silva',
        email: 'joao@email.com',
        cep: '12345678',
      })
    )
  })

  it('não chama onSubmit quando há erros de validação', async () => {
    const onSubmit = jest.fn()
    render(<CheckoutForm onSubmit={onSubmit} />)

    // Clica sem preencher nada — vai ter erros de validação
    await userEvent.click(screen.getByRole('button', { name: /finalizar/i }))

    // .not.toHaveBeenCalled() verifica que a função NUNCA foi chamada
    expect(onSubmit).not.toHaveBeenCalled()
  })
})