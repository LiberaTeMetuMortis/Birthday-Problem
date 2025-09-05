let trues = 0
let falses = 0



let gotMessages = 0
let terminatedWorkers = 0

const totalSampleSize = 100000000

for (let i = 0; i<10; i++) {
    const worker = new Worker("./worker.ts")


    worker.onmessage = (message) => {
        gotMessages++
        const [gotTrues, gotFalses] = message.data as [number, number]
        trues += gotTrues
        falses += gotFalses

        if (gotMessages===10) {
            console.log(trues*100/totalSampleSize, falses*100/totalSampleSize)
        }
    }

    worker.addEventListener("close", event => {
        terminatedWorkers++
        console.log(`Worker ${event.code}/10 is being closed`);
        if (terminatedWorkers===10) process.exit()
    });

    worker.postMessage([i, totalSampleSize/10])

}
