export const useUtils = () => {
    const arrayColumn = (array: any[], column: string) => {
        if(array.length > 0)
            return array.map(item => item[column])
        return [];
    }

    const objectClean = (obj: any) => {
        for (var propName in obj) {
            if (obj[propName] === null || obj[propName] === undefined 
                || String(obj[propName]).trim() === "") {
              delete obj[propName];
            }
          }
          return obj;
    }

    return {
        arrayColumn,
        objectClean
    }
}