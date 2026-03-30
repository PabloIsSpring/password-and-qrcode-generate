import prompt from "prompt"
import promptSchemaQRCode from "../../prompt/prompt-schema-qrcode.js"
import handle from "./handle.js";


async function createQrCode(params) {
    prompt.get(promptSchemaQRCode, handle);
    prompt.start();
}

export default createQrCode