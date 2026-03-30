import chalk from "chalk";

const mainPrompt = [
    {
    name: "select",
    description: chalk.yellow("escolha a ferramenta (1 - Qr Code ou (2 - Password"),
    pattern: /^[1-2]+$/,
    message: chalk.red("Escolha apenas entre 1 e 2"),
    required: true
    }
];

export default mainPrompt;