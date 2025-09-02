function createTypedKey(item: any): string {
  let key: string;

  if (item === null) {
    key = 'null:null';
  } else if (item === undefined) {
    key = 'undefined:undefined';
  } else if (typeof item === 'object') {
    key = `object:${JSON.stringify(item)}`;
  } else {
    key = `${typeof item}:${String(item)}`;
  }
  return key
}

export function findDuplicates<T>(arr: T[]): T[] {
  const seen = new Map<string, T>();
  const duplicates = new Map<string, T>();
  
  for (const item of arr) {
    const key = createTypedKey(item)
    
    if (seen.has(key)) {
      duplicates.set(key, item);
    } else {
      seen.set(key, item);
    }
  }
  
  return Array.from(duplicates.values());
}


const example = [
  2,3,4,'alek',5,'3',3,null,'alek',{a:1,b:2},null,{a:1,b:2}, '3'
]

console.log(findDuplicates(example))

