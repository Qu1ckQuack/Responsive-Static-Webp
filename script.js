const text = "Big gay like you shouldn't be here"

const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

async function scippie(text) {
    console.log("Hey!")
    await sleep(2000);
    console.log(text);
}

scippie(text);