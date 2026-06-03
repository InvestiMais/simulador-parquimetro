class Parquimetro {
    constructor(valorHora = 2.00) {
        this.valorHora = valorHora;
    }

    calcular(valor) {
        if (valor < 1.00) {
            return { status: "insuficiente" };
        }

        const tempoTotalMinutos = (valor / this.valorHora) * 60;
        return {
            status: "sucesso",
            tempo: Math.floor(tempoTotalMinutos),
            troco: (valor % this.valorHora).toFixed(2)
        };
    }
}

function iniciarCalculo() {
    const valor = parseFloat(document.getElementById('valorInserido').value);
    const parq = new Parquimetro(2.00); // 2 reais a hora
    const resultadoDiv = document.getElementById('resultado');
    
    const resposta = parq.calcular(valor);

    if (resposta.status === "insuficiente") {
        resultadoDiv.innerHTML = "<p style='color:red'>Valor insuficiente. Mínimo R$1,00.</p>";
    } else {
        resultadoDiv.innerHTML = `<p>Tempo: ${resposta.tempo} minutos</p>
                                  <p>Troco: R$${resposta.troco}</p>`;
    }
}