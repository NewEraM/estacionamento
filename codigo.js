class Estacionamento {
      constructor(valor) {
        this.valor = parseFloat(valor);
        this.tempo = 0;
        this.preco = 0;
        this.troco = 0;
      }

      calcularTempo() {
        if (this.valor < 1) {
          return "Valor insuficiente.";
        }

        if (this.valor >= 3) {
          this.tempo = 120;
          this.preco = 3.00;
        } else if (this.valor >= 1.75) {
          this.tempo = 60;
          this.preco = 1.75;
        } else if (this.valor >= 1.00) {
          this.tempo = 30;
          this.preco = 1.00;
        }

        this.troco = this.valor - this.preco;

        return `Tempo: ${this.tempo} minutos. Troco: R$ ${this.troco.toFixed(2)}`;
      }
    }

    // Função chamada ao clicar no botão
    function calcular() {
      let valorDigitado = document.getElementById("valor").value;
      let estacionamento = new Estacionamento(valorDigitado);
      document.getElementById("resultado").textContent = estacionamento.calcularTempo();
    }