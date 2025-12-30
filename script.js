// Definir classe ContaBancária

class ContaBancaria {
    //Propriedades
    #saldo;
    constructor() {
        this.#saldo = 0;
    }

    //Métodos
    depositar(valor) {
        this.#saldo += valor;
    }

    sacar(valor) {
        this.#saldo -= valor;
    }

    temSaldoParaSacar(valor) {
        return valor <= this.#saldo;
    }

    get saldo() {
        return this.#saldo;
    }
}


class CaixaEletronico {
    constructor() {
        this.conta = conta;
    }

    depositar() {
        //pegar o valor do depósito
        const valorDeposito = parseFloat(document.getElementById("valorDeposito").value)
        if (valorDeposito <= 0) {
            this.mostrarSaldo("Valor inválido!")
        } else {
            //fazer o depósito na conta
            this.conta.depositar(valorDeposito);
            //exibir saldo atualizado
            this.mostrarSaldo(this.conta.saldo);
        }
    }

    sacar() {
        // Pegar valor do saque
        const valorSaque = parseFloat(document.getElementById("valorSaque").value)
        if (valorSaque <= 0) {
            this.mostrarSaldo("Valor inválido!")
        } else {
            if (this.conta.temSaldoParaSacar(valorSaque)) {
                //Fazer o saque na conta
                this.conta.sacar(valorSaque);
                this.mostrarSaldo(this.conta.saldo);
            } else {
                //Mostrar saldo induficiente
                this.mostrarSaldo("insuficiente!")
            }
        }


    }


    mostrarSaldo(saldo) {
        document.getElementById("saldo").textContent = `Saldo: R$ ${saldo}`;
        document.getElementById("valorDeposito").value = '';
        document.getElementById("valorSaque").value = '';
    }
}


// Criar instâncias
const conta = new ContaBancaria();
const caixaEletronico = new CaixaEletronico(conta);

