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

function day2() {
    
    let content: string = fs.readFileSync("day2/input.txt", "utf-8");
    const arr: string[] = ["r", "o", "y", "g", "b", "v"];
    const len = arr.length;
    let s = 0;
    let idx = 0;
    content = day2_rearrange(content);
    for(const line of content) {
        let step = 0;
        do {
            idx = (idx + 1) % arr.length;
            step++;
        } while(arr[idx] != line)
        s += step;
    }
    console.log(s);
}

function day2_rearrange(original: string, arr: string[]=["r", "v", "b", "g", "y", "o"]) {
    // hashmap of letters ("r" : count of r in original)
    const hMap: Map<string, number> = new Map();
    let new_string = "";
    let orig_arr = Array.from(original);
    for(const ch of orig_arr) {
        hMap.has(ch) ? hMap.set(ch, hMap.get(ch)! + 1) : hMap.set(ch, 1);
    }
    for(const ch of arr) {
        new_string += (ch.repeat(hMap.get(ch)!));
    }

    return new_string;
}

function day3() {
    const content: string = fs.readFileSync("day3/input.txt", "utf-8");
    const lines: string[] = content.split(/\r?\n/);
    let count = 0;
    for(let i=0; i<lines.length; i++) {
        for(let j=0; j<lines[i]!.length; j++) {
            // from this hash we start the search
            if (lines[i]![j] == "#") {
                // we find another in the row
                for(let k=j+1; k<lines.length; k++) {
                    if (lines[i]![k] == "#") {
                        // from this point we need to find 2 more hashes that are directly below j and k (jk)
                        if(i+(k-j) < lines.length && lines[i+(k-j)]![j] == "#" && lines[i+(k-j)]![k] == "#") {
                            count++;
                        }
                    }
                }   
            }
        }
    }

    console.log(count);
}

day3();