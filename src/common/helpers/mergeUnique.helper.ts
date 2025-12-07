export const mergeUnique = (oldArr: string[], newArr: string[]) => {
    return Array.from(new Set([...oldArr, ...newArr]));
}