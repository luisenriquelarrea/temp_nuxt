export const useUtils = () => {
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
        objectClean
    }
}