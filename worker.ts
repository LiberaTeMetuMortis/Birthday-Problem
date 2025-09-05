import { createPepoleGroup, hasDuplicates } from "./helper_functions";
declare var self: Worker;


let trues = 0
let falses = 0



self.onmessage = (event: MessageEvent) => {
    const [index, sampleSize] = event.data as [number, number]
    console.log(`Creating worker ${index+1}/10`)
    trues = 0
    falses = 0
    for(let i = 0; i<sampleSize; i++) {
        const hasDuplicate = hasDuplicates(createPepoleGroup(23))
        if (hasDuplicate) trues++
        else falses++
    }
    postMessage([trues, falses])
    process.exit(index+1) // Not ideal but usable
}