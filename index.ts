import * as fs from 'fs';

function day1() {
    const content: string = fs.readFileSync("day1/input.txt", "utf-8");
    const lines: string[] = content.split(/\r?\n/);
    const hMap: Map<number, number> = new Map();
    const firstN = 3;

    for (const line of lines) {
        let n: number = +(line.trim());
        hMap.has(n) ? hMap.set(n, hMap.get(n)! + 1) : hMap.set(n, 1);
    }

    let sortedValues: [number, number][] = [];

    for(const pair of hMap) {
        sortedValues.push(pair);
    }

    // b[1] - a[1] was for the first star
    sortedValues.sort((a, b) => a[1] - b[1]);
    
    console.log(sortedValues.slice(0, firstN).reduce((acc, curr)=>acc * curr[0], 1));
}

day1();