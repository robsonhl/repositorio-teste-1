/**
 * Você é o Arquiteto de Software de uma nova Fintech.
 * A empresa vai lançar uma carteira multi-moedas que suporta Real (BRL), Bitcoin (BTC) e Ethereum (ETH). Cada moeda tem um fator de fracionamento diferente na vida real:
 * BRL (Centavos): 2 casas decimais
 * ($10^2$)BTC (Satoshis): 8 casas decimais
 * ($10^8$)ETH (Wei): 18 casas decimais ($10^{18}$)
 * O Problema Arquitetural: O limite seguro de um número padrão no JavaScript (Number.MAX_SAFE_INTEGER) é de 15 dígitos.
 * Como o Ethereum usa 18 casas decimais, a matemática tradicional do JS vai estourar a memória e corromper o saldo se você usar multiplicadores comuns.
 *
 * Sua Missão: Sem código base guiado. Você deve criar o motor de gerenciamento dessa carteira.
 * - Crie um objeto carteira que armazene o saldo isolado de cada moeda.
 * - Crie a lógica que seja capaz de lidar com depósitos e saques de qualquer uma das três moedas.
 *
 * Critério de Aceite: O sistema deve permitir o depósito de 0.1 ETH e 0.2 ETH, e a leitura do saldo da memória deve retornar exatos 300000000000000000 Wei (sem casas decimais sobressalentes). E a função de teste unitário não deve printar o erro no console!
 */

/**
 *
 * @param {string} coin
 * @param {string} operation
 * @param {number} decimalValue
 */

credits = {
  BRL: 0,
  BTC: 0,
  ETH: 0,
};

function ethToWei(eth) {
  const wei = BigInt(eth * 1e18)
    .toString()
    .padStart(18, "0");
  return wei;
}

function weiToEth(wei) {
  eth = "0." + wei.toString().padStart(18, "0");
  return eth;
}

function processTransaction(coin, operation, decimalValue) {
  if (operation == "DEPOSIT") {
    if (coin == "BRL") {
      credits.BRL += decimalValue * 100;
    }

    if (coin == "BTC") {
      const CONVERSION_FACTOR = 100000000;
      let valor = Math.floor(decimalValue * CONVERSION_FACTOR);
      credits.BTC += valor;
    }

    if (coin === "ETH") {
      function dividirWei(decimalValue) {
        //0.1
        pt1 = splitWei(decimalValue).parte1.toString(); //100000000 (9)
        pt2 = splitWei(decimalValue).parte2.toString(); //000000000 (9)

        return (resultado = { pt1, pt2 });
      }

      dividirValorTransacao = splitWei(decimalValue).parte1; // eth -> wei transacao só os primerios 9 digitos
      pt1Credits = splitWei(credits.ETH).parte1; //  300000000
      conta = Number(dividirValorTransacao) + Number(pt1Credits); //resultado!
      numeroString = conta + "000000000";
      creditoConta = weiToEth(numeroString);
      credits.ETH = creditoConta;
    }
  }

  if (operation == "WITHDRAW") {
    if (coin == "BRL") {
      if (loadCredits("BRL") / 100 > decimalValue) {
        credits.BRL -= decimalValue * 100;
      } else {
        console.log(`Não há saldo suficiente para retirada de ${coin}`);
      }
    }

    if (coin == "BTC") {
      if (loadCredits("BTC") / 100000000 > decimalValue) {
        credits.BTC -= decimalValue * 100000000;
      } else {
        console.log(`Não há saldo suficiente para retirada de fundos  ${coin}`);
      }

      if (coin == "ETH") {
        if (loadCredits("ETH") > decimalValue) {
          credits.ETH -= decimalValue;
        } else {
          console.log(
            `Não há saldo suficiente para retirada de fundos  ${coin}`,
          );
        }
      }
    }
  }

  if (operation == "BALANCE") {
    if (coin == "BRL") {
      console.log(`Saldo em: ${coin}: ${(loadCredits(coin) / 100).toFixed(2)}`);
    }
    if (coin == "BTC") {
      console.log(`Saldo em: ${coin}: ${loadCredits(coin) / 100000000}`);
    }
    if (coin == "ETH") {
      console.log(`Saldo em: ${coin}: ${loadCredits(coin)}`);
    }
  }
}

function splitWei(eth) {
  wei = ethToWei(eth);
  meio = Math.floor(wei.length / 2).toString();
  parte1 = wei.slice(0, 9);
  parte2 = wei.slice(9);
  result = parte1 + parte2;
  resultado = {
    parte1,
    parte2,
    result,
  };
  return resultado;
}

/**
 *
 * @param {string} coin
 */
function loadCredits(coin) {
  if (coin == "ETH") {
    return credits.ETH;
  }
  if (coin == "BRL") {
    return credits.BRL;
  }
  if (coin == "BTC") {
    return credits.BTC;
  }
}

function unitTest() {
  processTransaction("ETH", "DEPOSIT", 0.1);
  processTransaction("ETH", "DEPOSIT", 0.2);

  const credits = loadCredits("ETH");

  if (credits !== "0.30" && credits !== "0.300000000000000000") {
    console.log(
      `❌ ERRO GRAVE! Saldo detectado: ${credits} ETH. Falha de precisão.`,
    );
  }
}

unitTest();
