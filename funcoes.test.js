const funcoes = require('./funcoes')

test('O nome da pessoa é Ana', function(){

    const nome = funcoes.obterNome()

    expect(nome).toBe('Ana')
})

test ('A soma de 5 + 3 é igual a 8', function(){

    const resultado = funcoes.somar()

    expect(resultado).toBe(8)
})

test ('A multiplicação de 4 * 2 é igual a 8', function(){

    const resultado = funcoes.multiplicar()

    expect(resultado).toBe(8)
})

test ('A divisão de 10 / 2 é igual a 5', function(){

    const resultado = funcoes.dividir()

    expect(resultado).toBe(5)
})

test ('A idade da pessoa é 20 anos', function(){

    const idade = funcoes.obterIdade()

    expect(idade).toBe(20)
})