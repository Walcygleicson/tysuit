export const utils = {}

/**
 * Formata o texto para "dim". Cor cinza e levemente opaco.
 * @param {string} text 
 */
utils.pathStyle = (text = "") => {
    return `\x1b[2m ./${text}\x1b[0m`;
}

/**
 * Retorna uma mensagem de sucesso.
 * 
 * @param {string} target 
 */
utils.successMessage = (target = undefined) => {
    if (typeof target === "string") {
        target = ` \x1b[2m ./${target}\x1b[0m `;
    } else { target = ""}

    return `\x1b[42;1m PASS \x1b[0m All the${target}tests passed. 👍`
}