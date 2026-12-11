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

function day5_apply(idx: number, n: number, from: string="1", to: string="9") {
    switch (idx) {
        case 0: // // [bksp]
            n = Math.trunc(n / 10);
            break;
        case 1: // [0->3]
            n = Number(n.toString().replaceAll("0", "3"));
            break;
        case 2: // [*6]
            n *= 6;
            break;
        case 3: // [7]
            n == 0 ? n = 7 : n = n * 10 + 7;
            break;
        case 4: // [oct]
            n = Number(n.toString(8));
            break;
        case 5: // [*8]
            n *= 8;
            break;
        case 6: // [1]
            n == 0 ? n = 1 : n = n * 10 + 1;
            break;
        case 7: // [1->9]
            n = Number(n.toString().replaceAll("1", "9"));
            break;
        case 8: // [/2]
            n = Math.floor(n / 2);
            break;
            
    }
    return n;

}

function day5_collect(n: number, depth: number, keys: string[], maxDepth: number, seen: Set<number>): void {
    

    if (n > 9999) return;      
    if (seen.has(n)) return; 

    seen.add(n);

    for (let i = 0; i < keys.length; i++) {
        const next = day5_apply(i, n);
        day5_collect(next, depth + 1, keys, maxDepth, seen);
    }
}

function day5_sum(start: number, keys: string[], maxDepth = 3): number {
    const seen = new Set<number>();
    day5_collect(start, 0, keys, maxDepth, seen);

    let sum = 0;
    for (const v of seen) sum += v;
    return sum;
}



function day5() {
    const content: string = fs.readFileSync("day5/input.txt", "utf-8");
    const keys = content.split(/\[([^[\]]*)\]/).filter((s)=>s != ' ').filter((s) => s != '');
    console.log(keys);
    let s = 0;
    s = day5_sum(0, keys);
    console.log(s);

}

function day6_build_graph(lines: string[]) {
    const graph = new Map<string, Set<string>>();
    const addEdge = (a: string, b: string) => {
        if (!graph.has(a)) graph.set(a, new Set());
        if (!graph.has(b)) graph.set(b, new Set());
        graph.get(a)!.add(b);
        graph.get(b)!.add(a);
    };

    for (const line of lines) {
        if (!line.trim()) continue;              
        const [node, rest] = line.split('-');
        if (!rest) { if (!graph.has(node!)) graph.set(node!, new Set()); continue; }
        for (const other of rest.split(',')) addEdge(node!.trim(), other.trim());
    }
    return graph;

}

function day6_eccentricity(graph: Map<string, Set<string>>, start: string) {
    const dist = new Map([[start, 0]]);
    const queue = [start];
    let max = 0;
    for (let i = 0; i < queue.length; i++) {
        const cur = queue[i]!;
        for (const nb of graph.get(cur)!) {
            if (!dist.has(nb)) {
                const d = dist.get(cur)! + 1;
                dist.set(nb, d);
                max = Math.max(max, d);
                queue.push(nb);
            }
        }
    }
    return max;
}

function day6_graphcenter(graph: Map<string, Set<string>>) {
    let best = '', bestEcc = Infinity;
    for (const node of graph.keys()) {
        const e = day6_eccentricity(graph, node);
        if (e < bestEcc) { bestEcc = e; best = node; }
    }
    return best;
}

function day6() {
    const content: string = fs.readFileSync("day6/input.txt", "utf-8");
    const lines: string[] = content.split(/\r?\n/);
    
    let graph = day6_build_graph(lines);
    let best = day6_graphcenter(graph);
    console.log(best);
    
}

function day7_recurse(key: string, map: Map<string, [[number, number] | [string, string] | undefined, string | undefined | [string, string]]>) {
    if (map.get(key)![1] == null || map.get(key)![1] == undefined) {
        return [map.get(key)![0]![0]!, map.get(key)![0]![1]];
    }

    if (typeof map.get(key)![1]! === 'string') {
        //@ts-ignore
        let coord = day7_recurse(map.get(key)![1], map);
        let orig_coord = map.get(key)![0]!;
       map.set(key, [[Number(coord![0])+Number(orig_coord[0]), Number(coord![1])+Number(orig_coord[1])], undefined]);
        
    } else if(Array.isArray(map.get(key)![1]!)) {
        let first = day7_recurse(map.get(key)![1]![0], map);
        let second = day7_recurse(map.get(key)![1]![1], map);
        map.set(key, [[(Number(first![0])+Number(second![0]))/2, (Number(first![1])+Number(second![1]))/2], undefined]);
    }

    return [map.get(key)![0]![0]!, map.get(key)![0]![1]];
}

// second part basically needs to be solved like system of vector equations
function day7() {
    const content: string = fs.readFileSync("day7/input.txt", "utf-8");
    const lines: string[] = content.split(/\r?\n/);
    const hMap: Map<string, [[number, number] | [string, string] | undefined, string | undefined | [string, string]]> = new Map();
    for(const line of lines) {
        const information = line.split(" ");
        // if it's a coordinate that is already determined
        if (information.includes('at')) {
            let coordinate = information[3]?.split(',');
            hMap.set(information[0]!, [[Number(coordinate![0]!), Number(coordinate![1]!)], undefined]);
        }
        else if(information.includes('from')) {
            let coordinate = information[2]?.split(',');
            hMap.set(information[0]!, [[coordinate![0]!, coordinate![1]!], information[4]!])
        } else if(information.includes('between')) {
            hMap.set(information[0]!, [undefined, [information[3]!, information[5]!]]);
        }
    }

    for(const key of hMap.keys()) {
        if (key == 'SHOVEL') {
            let coords = day7_recurse('SHOVEL', hMap);
            console.log(coords);
        }
    }
}

function day8_reverse(s: string) {
    return s.split("").reverse().join("");
}

function day8() {
    const content: string = fs.readFileSync("day8/input.txt", "utf-8");
    const lines: string[] = content.split(/\r?\n/);
    let seed, start, len;
    for(const line of lines) {
        let l = line.split(' ');
        console.log(l);
        if(l.includes("Seed:")) {
            seed = l[1];
        } else if(l.includes("start:")) {
            start = l[2];
        } else if(l.includes("length:")) {
            len = l[2];
        }
    }
    // gauss sum formula for part 2 (going backwards essentially and using groups) ?
    let letterIdx = 0;
    let i = 1;
    while(seed!.length < Number(start) +  Number(len)-1) {
        let tmp = seed?.substring(letterIdx, i+letterIdx);
        letterIdx++;
        seed += day8_reverse(tmp!);
        console.log(seed!.length);
        i++;
    }
    console.log(Number(start)-1, Number(start) +  Number(len)-1);
    console.log(seed?.substring(Number(start)-1, Number(start) +  Number(len)-1));
}


// ================ DAY 10 =====================

function parse_maps(input: string): Grid[] {
    return input
        .trim()
        .split(/\r?\n\s*\r?\n/)                         
        .map(block => block.split(/\r?\n/).map(line => [...line]));
}

type Grid = string[][];

const DIRS = [[-1, 0], [1, 0], [0, -1], [0, 1]];

function grid_solver(grid: Grid, startR: number, startC: number): number {
    const rows = grid.length;
    const cols = grid[0]!.length;

    const visited: boolean[][] = grid.map(line => line.map(() => false));
    const queue: [number, number, number][] = [[startR, startC, 0]];
    visited[startR]![startC] = true;

    let head = 0;
    while (head < queue.length) {
        const [r, c, steps] = queue[head++]!;

        if (grid[r]![c] === "S") return steps;

        for (const [dr, dc] of DIRS) {
            const nr = r + dr!;
            const nc = c + dc!;

            if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) continue;
            if (grid[nr]![nc] === "#") continue;                          
            if (visited[nr]![nc]) continue;                            

            visited[nr]![nc] = true;
            queue.push([nr, nc, steps + 1]);
        }
    }
    return -1;
}


function day10() {
    const content = fs.readFileSync("day10/input.txt").toString();
    let gridCount = 0;
    let s = 0;
    let p = 1;
    for(const grid of parse_maps(content)) {
        for(let r=0; r<grid.length; r++) {
            for(let c=0; c<grid[r].length; c++) {
                if(grid[r][c] == "@") {
                    if (gridCount == 4 || gridCount == 16 || gridCount == 21 || gridCount == 24) {
                        p *= s;
                        s = 0;          
                    }
                    s += grid_solver(grid, r, c);
                    gridCount++;
                }
            }
        }
    }
    p *= s;
    console.log(p);
}


function day11() {
    const content = fs.readFileSync("day11/example.txt", "utf-8");
    const lines: string[] = content.split(/\r?\n/);
    let acc = 0, prev = 0;
    let cnt = 0;
    // part 2 requires looking at ranges, this is not an optimal solution for part 2
    while(acc < 1000) {
        prev = acc;
        for(const line of lines) {
            let cond = false;
            const information = line.split(' ');
            if (information.includes('if')) {
                switch(information[7]) {
                    case '<':
                        if(acc < Number(information[8]))
                            cond = true;
                        break;
                    case '>':
                        if(acc > Number(information[8]))
                            cond = true;
                        break;

                }
            } else {
                cond = true;
            }
            if(cond) {
                switch(information[3]) {
                    case '+':
                        acc += Number(information[4]);
                        break;
                    case '-':
                        information[4] == "acc" ? acc = Number(information[2]) - acc : acc -= Number(information[4]);
                        break;
                }

            }
        }
        if(acc == 2026) {
            cnt+=1;
        }
        acc = prev + 1;
    }
    
    console.log(cnt);
}

day11();