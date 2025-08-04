//Elementos da interface
const form = document.getElementById("start-form");
const quizDiv = document.getElementById("quiz");
const questionText = document.getElementById("question-text");
const answersDiv = document.getElementById("answers");
const nextButton = document.getElementById("next-button");
const resultDiv = document.getElementById("result");

//Variáveis de controle
let studentName = "";
let serie = "";
let disciplina = "";
let currentQuestion = 0;
let score = 0;

//Banco de perguntas separadas por série e disciplina
const questions = {
    "3serie": {
        matematica: [
            {
                question:"1. Se é um número real tal que -2 < x < 3, quais das seguintes afirmações é verdadeira?",
                options: ["a)x pode ser igual a 3", "b)x pode ser igual a -2", "c)x pode ser igual a 4", "d)x pode ser igual a 0"],
                correct: 3
            },
            {
                question: "2. Qual é a coordenada x do ponto A no plano cartesiano sabendo que ele está localizado no quadrante II",
                options: ["a) Positiva.", "b) Negativa.", "c) Zero.", "d) Não pode ser determinada."],
                correct: 1
            },
            {
                question: "3. Dado um segmento de reta AB cujas extremidades estão nas coordenadas A (1, 3) e B (– 5, – 6), quais são as coordenadas do seu ponto médio?",
                options: ["a) M = (– 1,5; – 2)", "b) M = (– 2; – 1,5)", "c) M = (2; 1,5)", "d) M = (1,5; 2)"],
                correct: 1
            },
            {
                question: "4. Maria ganha um salário de R$ 3 000,00 por mês. Ela recebeu um aumento de 20%. Qual será o novo salário de Maria?",
                options: ["a) R$ 3 000,00", "b) R$ 2 400,00", "c) R$ 3 600,00", "d) R$ 4 200,00"],
                correct: 2
            },
            {
                question: "5. Uma loja de roupas está com uma promoção de 25% de desconto em todas as peças. Se uma camisa custa R$ 80,00, qual será o preço da camisa com o desconto?",
                options: ["a) R$ 60,00", "b) R$ 80,00", "c) R$ 100,00 ", "d) R$ 120,00"],
                correct: 0
            },
            {
                question: "6. A cidade de Arvoredo tem dois marcos históricos importantes: a Praça Central, localizada no ponto A(3,4), e a Torre do Relógio, situada no ponto B(7,1) no mapa da cidade, representado em um plano cartesiano. O departamento de turismo da cidade quer colocar placas informativas que indiquem a distância exata entre esses dois marcos. A distância, em unidades de mapa, que será informada é de",
                options: ["a) 3 unidades.", "b) 4 unidades.", "c) 5 unidades.", "d) 6 unidades."],
                correct: 2
            },
            {
                question: "7. Qual a distância entre dois pontos que possuem as coordenadas P (–4,4) e Q (3,4)?",
                options: ["a) 4", "b) 5", "c) 6", "d) 7"],
                correct: 3
            },
            {
                question: "8. O número de faces de um poliedro convexo que possui 34 arestas é igual ao número de vértices. Quantas faces possui esse poliedro?",
                options: ["a) 18", "b) 20", "c) 36", "d) 34"],
                correct: 0
            },
            {
                question: "9.(Fuvest) O número de faces triangulares de uma pirâmide é 11. Pode-se, então, afirmar que essa pirâmide possui:",
                options: ["A) 33 vértices e 22 arestas.", "B) 12 vértices e 11 arestas.", "C) 12 vértices e 22 arestas.", "D) 11 vértices e 22 arestas."],
                correct: 2
            },

            {
                question:"1. Se  é um número real tal que -2 < x < 3, qual das seguintes afirmações é verdadeira?",
                options:["a) x pode ser igual a 3.","b) x pode ser igual a -2 ","c) x pode ser igual a 4.","d) x pode ser igual a 0 "],
                correct :0
            },
            {
                question:"1. Maria ganha um salário de R$ 3 000,00 por mês. Ela recebeu um aumento de 20%. Qual será o novo salário de Maria?",
                options:["a) R$ 3 000,00","b) R$ 2 400,00","c) R$ 3 600,00","d) R$ 4 200,00","e) R$ 4 500,00"],
                correct :0
            },
            {
                question:"2. Uma loja de roupas está com uma promoção de 25% de desconto em todas as peças. Se uma camisa custa R$ 80,00, qual será o preço da camisa com o desconto?",
                options:["a) R$ 60,00","b) R$ 80,00","c) R$ 100,00","d) R$ 120,00","e) R$ 125,00"],
                correct :0
            },
        ],
        portugues:  [
            {
              context: `Para responder às questões 1 e 2, leia a crônica “Anúncio de João Alves”, de Carlos Drummond de Andrade (1902-1987), publicada originalmente em 1954.
          
          Figura o anúncio em um jornal que o amigo me mandou, e está assim redigido:
          
          À procura de uma besta
          A partir de 6 de outubro do ano cadente, sumiu-me uma besta vermelho-escura com os seguintes característicos:
          – calçada e ferrada de todos os membros locomotores;
          – um pequeno quisto na base da orelha direita;
          – crina dividida em duas seções em consequência de um golpe, cuja extensão pode alcançar de quatro a seis centímetros, produzido por jumento.
          
          Essa besta, muito domiciliada nas cercanias deste comércio, é muito mansa e boa de sela, e tudo me induz ao cálculo de que foi roubada, assim que hão sido falhas todas as indagações.
          
          Quem, pois, apreendê-la em qualquer parte e a fizer entregue aqui, ou pelo menos notícia exata ministrar, será razoavelmente remunerado.
          
          Itambé do Mato Dentro, 19 de novembro de 1899.
          (a) João Alves Júnior
          
          Cinquenta e cinco anos depois, prezado João Alves Júnior, tua besta vermelho-escura, mesmo que tenha aparecido, já é pó no pó. E tu mesmo, se não estou enganado, repousas suavemente no pequeno cemitério de Itambé.
          
          Mas teu anúncio continua um modelo no gênero — se não para ser imitado, ao menos como objeto de admiração literária.
          
          Reparo, antes de tudo, na limpeza de tua linguagem. Não escreveste apressada e toscamente, como seria de esperar de tua condição rural. Pressa, não a tiveste, pois o animal desapareceu a 6 de outubro, e só a 19 de novembro recorreste à Cidade de Itabira.
          
          Antes, procedeste a indagações. Falharam. Formulaste, depois, um raciocínio: houve roubo. Só então pegaste da pena, e traçaste um belo e nítido retrato da besta.
          
          Não disseste que todos os seus cascos estavam ferrados; preferiste dizê-lo “de todos os seus membros locomotores”. Nem esqueceste esse pequeno quisto na orelha, e essa divisão da crina em duas seções, que teu zelo naturalista e histórico atribuiu com segurança a um jumento.
          
          Por ser “muito domiciliada nas cercanias deste comércio”, isto é, do povoado e sua feirinha semanal, inferiste que não teria fugido, mas antes foi roubada. Contudo, não o afirmas em tom peremptório: “tudo me induz a esse cálculo”.
          
          Revelas aí a prudência mineira, que não avança (ou não avançava) aquilo que não seja a evidência mesma. É cálculo, raciocínio, operação mental e desapaixonada como qualquer outra, e não denúncia formal.
          
          Finalmente — deixando de lado outras excelências de tua prosa útil — a declaração final: quem a apreender ou pelo menos “notícia exata ministrar”, será “razoavelmente remunerado”. Não prometes recompensa tentadora; não fazes praça de generosidade ou largueza; acenas com o razoável, com a justa medida das coisas, que deve prevalecer mesmo no caso de bestas perdidas e entregues.
          
          Já é muito tarde para sairmos à procura de tua besta, meu caro João Alves do Itambé. Entretanto, essa criação volta a existir, porque soubeste descrevê-la com decoro e propriedade, num dia remoto, e o jornal a guardou, e alguém hoje a descobre — e muitos outros são informados da ocorrência.
          
          Se lesses os anúncios de objetos e animais perdidos, na imprensa de hoje, ficarias triste. Já não há essa precisão de termos e essa graça no dizer, nem essa moderação, nem essa atitude crítica.
          
          Não há, sobretudo, esse amor à tarefa bem-feita, que se pode manifestar até mesmo num anúncio de besta sumida.
          
          `,
              question: "Na crônica, João Alves é descrito como",
              options: [
                "rústico e mesquinho",
                "calculista e interesseiro",
                "generoso e precipitado",
                "sensato e meticuloso",
                "ingênuo e conformado"
              ],
              correct: 3
            },
            {
              context: `Para responder às questões 1 e 2, leia a crônica “Anúncio de João Alves”, de Carlos Drummond de Andrade (1902-1987), publicada originalmente em 1954.
          
          Figura o anúncio em um jornal que o amigo me mandou, e está assim redigido:
          
          À procura de uma besta
          A partir de 6 de outubro do ano cadente, sumiu-me uma besta vermelho-escura com os seguintes característicos:
          – calçada e ferrada de todos os membros locomotores;
          – um pequeno quisto na base da orelha direita;
          – crina dividida em duas seções em consequência de um golpe, cuja extensão pode alcançar de quatro a seis centímetros, produzido por jumento.
          
          Essa besta, muito domiciliada nas cercanias deste comércio, é muito mansa e boa de sela, e tudo me induz ao cálculo de que foi roubada, assim que hão sido falhas todas as indagações.
          
          Quem, pois, apreendê-la em qualquer parte e a fizer entregue aqui, ou pelo menos notícia exata ministrar, será razoavelmente remunerado.
          
          Itambé do Mato Dentro, 19 de novembro de 1899.
          (a) João Alves Júnior
          
          Cinquenta e cinco anos depois, prezado João Alves Júnior, tua besta vermelho-escura, mesmo que tenha aparecido, já é pó no pó. E tu mesmo, se não estou enganado, repousas suavemente no pequeno cemitério de Itambé.
          
          Mas teu anúncio continua um modelo no gênero — se não para ser imitado, ao menos como objeto de admiração literária.
          
          Reparo, antes de tudo, na limpeza de tua linguagem. Não escreveste apressada e toscamente, como seria de esperar de tua condição rural. Pressa, não a tiveste, pois o animal desapareceu a 6 de outubro, e só a 19 de novembro recorreste à Cidade de Itabira.
          
          Antes, procedeste a indagações. Falharam. Formulaste, depois, um raciocínio: houve roubo. Só então pegaste da pena, e traçaste um belo e nítido retrato da besta.
          
          Não disseste que todos os seus cascos estavam ferrados; preferiste dizê-lo “de todos os seus membros locomotores”. Nem esqueceste esse pequeno quisto na orelha, e essa divisão da crina em duas seções, que teu zelo naturalista e histórico atribuiu com segurança a um jumento.
          
          Por ser “muito domiciliada nas cercanias deste comércio”, isto é, do povoado e sua feirinha semanal, inferiste que não teria fugido, mas antes foi roubada. Contudo, não o afirmas em tom peremptório: “tudo me induz a esse cálculo”.
          
          Revelas aí a prudência mineira, que não avança (ou não avançava) aquilo que não seja a evidência mesma. É cálculo, raciocínio, operação mental e desapaixonada como qualquer outra, e não denúncia formal.
          
          Finalmente — deixando de lado outras excelências de tua prosa útil — a declaração final: quem a apreender ou pelo menos “notícia exata ministrar”, será “razoavelmente remunerado”. Não prometes recompensa tentadora; não fazes praça de generosidade ou largueza; acenas com o razoável, com a justa medida das coisas, que deve prevalecer mesmo no caso de bestas perdidas e entregues.
          
          Já é muito tarde para sairmos à procura de tua besta, meu caro João Alves do Itambé. Entretanto, essa criação volta a existir, porque soubeste descrevê-la com decoro e propriedade, num dia remoto, e o jornal a guardou, e alguém hoje a descobre — e muitos outros são informados da ocorrência.
          
          Se lesses os anúncios de objetos e animais perdidos, na imprensa de hoje, ficarias triste. Já não há essa precisão de termos e essa graça no dizer, nem essa moderação, nem essa atitude crítica.
          
          Não há, sobretudo, esse amor à tarefa bem-feita, que se pode manifestar até mesmo num anúncio de besta sumida.
          
          `,
              question: "O humor presente na crônica decorre, entre outros fatores, do fato de o cronista",
              options: [
                "debruçar-se sobre um antigo anúncio de besta desaparecida.",
                "esforçar-se por ocultar a condição rural do autor do anúncio.",
                "duvidar de que o autor do anúncio seja mesmo João Alves.",
                "empregar o termo “besta” em sentido também metafórico.",
                "acreditar na possibilidade de se recuperar a besta de João Alves."
              ],
              correct: 1
            },
            {
              context: `Leia o trecho abaixo, retirado de um artigo de opinião, e responda ao que se pede.
          
          A dificuldade de estabelecer e manter relacionamentos intergeracionais
          Neste último fim de semana, li no UOL algo que me interessou:
          “Veto de crianças em casamento é moda, mas pode pegar mal para noivos.”
          
          Ao ler a reportagem, fiquei sabendo que muitos noivos não querem a presença de crianças na cerimônia de seu casamento e que deixam isso muito claro no convite.
          
          [...]
          
          Ao ler a reportagem citada, não fiquei surpresa. Faz tempo que temos tido dificuldade de estabelecer e manter relacionamentos intergeracionais e que temos retirado de situações públicas as crianças e os velhos, principalmente. Temos, portanto, um bom convite à reflexão sobre o estilo de vida que temos adotado.
          
          [...]
          
          As famílias enfrentam dificuldades de convivência devido, em parte, a essa nossa dificuldade de relacionamento intergeracional. Muitos pais não conseguem ensinar aos filhos de idades diferentes a convivência respeitosa e amigável entre eles.
          
          Empresas também enfrentam o desafio de formar equipes de trabalho com a presença de colegas com idades distantes:
          – os mais velhos não compreendem os mais jovens e os criticam;
          – e estes não sabem muito bem como integrar-se com os mais experientes e mais velhos do que eles em uma mesma tarefa.
          
          Fica bem mais difícil viver dessa maneira, segregados em grupos etários. Por isso, podemos e precisamos mudar algumas de nossas concepções sobre a vida.
          
          Primeiramente, é preciso lembrar:
          todos fomos crianças, e todos seremos velhos.
          
          [...]`,
              question: "De acordo com a leitura do artigo, é possível concluir que a tese defendida pela articulista é a de que é preciso:",
              options: [
                "formar equipes de trabalho com a presença de pessoas mais jovens e mais experientes.",
                "refletir sobre as dificuldades de convivência familiar.",
                "refletir sobre os relacionamentos intergeracionais em nossa sociedade.",
                "reconhecer as dificuldades dos relacionamentos intergeracionais."
              ],
              correct: 2
            },
            {
              context: `10 anos de “hashtag”: a ferramenta que mobiliza a internet
          A “hashtag”, ícone das redes sociais, celebrou em 2017 seus primeiros 10 anos de uso no acompanhamento dos grandes eventos mundiais, com um efeito de mobilização e expressão de emoção e humor.
          
          A palavra-chave precedida pelo símbolo do jogo da velha (#) foi popularizada pelo Twitter, antes de ser incorporada por outras redes sociais.
          
          A invenção foi de Chris Messina, designer americano especialista em redes sociais. Em 23 de agosto de 2007, o usuário intensivo do Twitter propôs, em um tuíte, usar o jogo da velha para reagrupar mensagens sobre um mesmo assunto.
          
          Ele lançou, então, a primeira hashtag:
          #barcamp, sobre oficinas participativas dedicadas à inovação na web.
          
          O compartilhamento das palavras-chave — que já são citadas 125 milhões de vezes por dia no mundo — já serviu de trampolim para mobilizações em massa.
          
          Alguns slogans que tiveram grande efeito mobilizador foram:
          
          #BlackLivesMatter (Vidas Negras Importam), após a morte de vários cidadãos americanos negros pela polícia;
          
          #OccupyWallStreet (Ocupem Wall Street), referente ao movimento que acampou no coração de Manhattan para denunciar os abusos do capitalismo.`,
              question: "Ao descrever a história e os exemplos de utilização da hashtag, o texto evidencia que",
              options: [
                "a incorporação desse recurso expressivo pela sociedade impossibilita a manutenção de seu uso original.",
                "a incorporação desse recurso expressivo pela sociedade o flexibilizou e o potencializou.",
                "a incorporação pela sociedade caracterizou esse recurso expressivo de forma definitiva.",
                "esse recurso expressivo se tornou o principal meio de mobilização social pela internet.",
                "esse recurso expressivo precisou de uma década para ganhar notabilidade social."
              ],
              correct: 1
            },
            {
              context: `Uma tuiteratura?
          As novidades sobre o Twitter já não cabem em 140 toques.
          
          Informações vindas dos EUA dão conta de que a marca de 100 milhões de adeptos acaba de ser alcançada e que a Biblioteca do Congresso, um dos principais templos da palavra impressa, vai guardar em seu arquivo todos os tweets — ou seja, as mensagens do microblog.
          
          No Brasil, o fenômeno não chega a tanto, mas já somos o segundo país com o maior número de tuiteiros.
          
          Também aqui o Twitter está sendo aceito em territórios antes exclusivos do papel. A própria Academia Brasileira de Letras abriu um concurso de microcontos para textos com apenas 140 caracteres.
          
          Também se fala das possibilidades literárias desse meio que se caracteriza pela concisão. Já há até um neologismo, “tuiteratura”, para indicar os:
          
          “enunciados telegráficos com criações originais, citações ou resumos de obras impressas.”
          
          Por ora, pergunto — como se estivesse tuitando:
          Querer fazer literatura com palavras de menos não é pretensão demais?`,
              question: "Neste contexto de inovações linguísticas, a linguagem do Twitter apresenta como característica relevante",
              options: [
                "a concisão relativa ao texto ao adotar como regra o uso de uma quantidade predefinida de toques.",
                "a frequência de neologismos criados com a finalidade de tornar a mensagem mais popular.",
                "o uso de expressões exclusivas da nova forma literária para substituir palavras usuais do português.",
                "o emprego de palavras pouco usuais no dia a dia para reafirmar a originalidade e o espírito crítico dos usuários desse tipo de rede social.",
                "o uso de palavras e expressões próprias da mídia eletrônica para restringir a participação de usuários."
              ],
              correct: 0
            },
            {
              context: ``,
              question: "Qual das seguintes alternativas melhor descreve o gênero textual crônica?",
              options: [
                "A crônica se concentra na apreensão pessoal do cotidiano, proporcionando uma visão única e subjetiva do mundo.",
                "A crônica adota uma perspectiva política e social, explorando questões profundas da literatura marginal e da periferia.",
                "A crônica é conhecida pela manifestação livre e subjetiva do eu lírico e por não ter foco em questões cotidianas.",
                "A crônica apresenta a múltipla perspectiva da vida humana e social, sem ênfase na visão pessoal do autor.",
                "A crônica é estruturada de forma semelhante ao romance, com uma trama complexa e personagens bem desenvolvidos."
              ],
              correct: 0
            },
            {
              context: ``,
              question: "Sobre a crônica e a literatura marginal, pode-se afirmar que",
              options: [
                "as crônicas focam experiências pessoais e cotidianas, e a literatura marginal se caracteriza pela independência e pela informalidade na produção.",
                "tanto a crônica quanto a literatura marginal compartilham uma abordagem subjetiva e pessoal, destacando as vivências individuais dos autores.",
                "a crônica é um gênero literário predominantemente associado a autores renomados, enquanto a literatura marginal é caracterizada por escritores desconhecidos.",
                "a literatura marginal é conhecida por sua preocupação com questões políticas e sociais, enquanto a crônica é frequentemente apolítica.",
                "a crônica e a literatura marginal não apresentam diferenças significativas em suas características literárias e estilísticas; além disso, ambas tratam de temas políticos."
              ],
              correct: 0
            },
            {
              context: `De quem são os meninos de rua?
          Eu, na rua, com pressa, e o menino segurou no meu braço, falou qualquer coisa que não entendi.
          
          Fui logo dizendo que não tinha, certa de que ele estava pedindo dinheiro.
          Não estava. Queria saber a hora.
          
          Talvez não fosse um Menino De Família, mas também não era um Menino De Rua.
          É assim que a gente divide:
          
          Menino De Família é aquele bem-vestido, com tênis da moda e camiseta de marca, que usa relógio — e a mãe dá outro se o dele for roubado por um Menino De Rua.
          
          Menino De Rua é aquele que, quando a gente passa perto, segura a bolsa com força porque pensa que ele é pivete, trombadinha, ladrão.
          
          `,
              question: "Esse fragmento de crônica aborda principalmente o preconceito relacionado",
              options: [
                "ao gênero.",
                "à orientação sexual.",
                "à idade.",
                "à aparência física.",
                "à classe social."
              ],
              correct: 4
            },
            {
              context: `De quem são os meninos de rua?
          Eu, na rua, com pressa, e o menino segurou no meu braço, falou qualquer coisa que não entendi.
          
          Fui logo dizendo que não tinha, certa de que ele estava pedindo dinheiro.
          Não estava. Queria saber a hora.
          
          Talvez não fosse um Menino De Família, mas também não era um Menino De Rua.
          É assim que a gente divide:
          
          Menino De Família é aquele bem-vestido, com tênis da moda e camiseta de marca, que usa relógio — e a mãe dá outro se o dele for roubado por um Menino De Rua.
          
          Menino De Rua é aquele que, quando a gente passa perto, segura a bolsa com força porque pensa que ele é pivete, trombadinha, ladrão.
          
          `,
              question: "No trecho “Eu, na rua, com pressa, e o menino segurou no meu braço”, a ordem dos constituintes da sentença cria um efeito específico. Qual é esse efeito?",
              options: [
                "Ênfase no sujeito da ação.",
                "Ênfase no objeto da ação.",
                "Ênfase no local da ação.",
                "Ênfase no tempo da ação.",
                "Ênfase na fala do menino."
              ],
              correct: 2
            },
            {
              context: `De quem são os meninos de rua?
          Eu, na rua, com pressa, e o menino segurou no meu braço, falou qualquer coisa que não entendi.
          
          Fui logo dizendo que não tinha, certa de que ele estava pedindo dinheiro.
          Não estava. Queria saber a hora.
          
          Talvez não fosse um Menino De Família, mas também não era um Menino De Rua.
          É assim que a gente divide:
          
          Menino De Família é aquele bem-vestido, com tênis da moda e camiseta de marca, que usa relógio — e a mãe dá outro se o dele for roubado por um Menino De Rua.
          
          Menino De Rua é aquele que, quando a gente passa perto, segura a bolsa com força porque pensa que ele é pivete, trombadinha, ladrão.
          
          `,
              question: "Na oração “a mãe dá outro se o dele for roubado por um Menino De Rua”, o trecho em destaque expressa",
              options: [
                "o sujeito que sofre a ação verbal.",
                "o objeto da ação verbal.",
                "o agente que pratica a ação verbal.",
                "o lugar onde se passa a ação verbal.",
                "a ação verbal narrada."
              ],
              correct: 2
            }
            ],
    }
};
//Ao enviar o formulario, iniciamos o quiz
form.addEventListener("submit", function (e){
    e.preventDefault();
    
    //Capturar os dados dos estudantes
    studentName = document.getElementById("name").value;
    serie = document.getElementById("serie").value;
    disciplina = document.getElementById("disciplina").value;

    //Verificar se todos os campos foram preenchidos 
    if (!studentName || !serie || !disciplina) return;

    //esconde o formulario e monstra a primeira pergunta 
    form.style.display = "none";
    quizDiv.style.display = "block";
    showQuestion();
});

//Exibe a pergunta atual
    function showQuestion() {
    const q = questions[serie][disciplina][currentQuestion];
    questionText.textContent = q.question;
    answersDiv.innerHTML = "";

        //atualiza barra de progresso
    const total = questions[serie][disciplina].length;
    const percent = ((currentQuestion) / total) * 100;
    document.getElementById("progress").style.width = `${percent}%`;

    //cria os botões de resposta
    q.options.forEach((opt, idx) => {
        const btn = document.createElement("button");
        btn.textContent = opt;
        btn.onclick = () => {
            const buttons = answersDiv.querySelectorAll("button");

            
        buttons.forEach((b, i) => {
            b.disabled = true;
            if(i === q.correct){
                b.classList.add("correct");
            } else if (i === idx) {
                b. classList.add("wrong");
            }
        });

        if (idx === q.correct) score++;
        nextButton.style.display = "block";
        };
        answersDiv.appendChild(btn);

    });
} 
//Avança para a proxima pergunta ou exibe resultado 
nextButton.addEventListener("click", () => {
    currentQuestion++;
    nextButton.style.display = "none";
    
    const total = questions[serie][disciplina].length;
    if (currentQuestion < total ) {
        showQuestion();
    } else {
        showResult();
    }
});
//Exibe o resultado final
function showResult() {
    quizDiv.style.display = "none";
    resultDiv.style.display = "block";

    //Enche a barra de progresso
    document.getElementById("progress").style.width = `100%`;

    const total = questions[serie][disciplina].length;
    const nota = (score / total) * 10;

    resultDiv.innerHTML = `
    <h2> Resultado de ${studentName}
    <p><strong>Disciplina:</strong> ${disciplina.toUpperCase()} | <strong>Série:</strong> ${serie}</p>
    <p><strong>Nota Final:</strong> ${nota.toFixed(1)} / 10</p>
    <p "style="font-size:1.2em;">
    ${nota >= 6 ? "Parabéns! Continue assim!" :"Você pode melhorar, continue estudando"}
    `;
}
