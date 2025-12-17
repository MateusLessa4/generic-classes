// Classe que representa um herói
class Heroi {

    // O construtor é chamado quando criamos um novo herói
    constructor(nome, idade, tipo) {
        this.nome = nome;   // Armazena o nome do herói
        this.idade = idade; // Armazena a idade do herói
        this.tipo = tipo;   // Armazena o tipo do herói (guerreiro, mago, etc.)
    }

    // Método responsável por realizar o ataque
    atacar() {

        // Variável que vai guardar o tipo de ataque conforme o tipo do herói
        let ataque;

        // Estrutura de decisão para definir o ataque correto
        if (this.tipo === "mago") {
            ataque = "magia";
        } else if (this.tipo === "guerreiro") {
            ataque = "espada";
        } else if (this.tipo === "monge") {
            ataque = "artes marciais";
        } else if (this.tipo === "ninja") {
            ataque = "shuriken";
        } else {
            ataque = "um ataque desconhecido"; // Padrão caso o tipo não exista
        }

        // Exibe a mensagem final do ataque
        console.log(`O ${this.tipo} atacou usando ${ataque}`);
    }
}

const herois = [
    new Heroi("Arthus", 30, "guerreiro"),
    new Heroi("Merlin", 150, "mago"),
    new Heroi("Lee", 40, "monge"),
    new Heroi("Kenshi", 25, "ninja")
];

// Repetição para fazer todos atacarem
for (let heroi of herois) {
    heroi.atacar();
}