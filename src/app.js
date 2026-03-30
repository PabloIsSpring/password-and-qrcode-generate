import prompt from "prompt";

import mainPrompt from "./prompt/prompt-schema-main.js"
import createQrCode from "./service/qr-code/create.js";
import createPassword from "./service/password/create.js";

async function main() {
    prompt.get(mainPrompt, async (err, choice) => {
        if(choice.select == 1) await createQrCode()
        if(choice.select == 2) await createPassword()
    }) 

    prompt.start();
}

main();