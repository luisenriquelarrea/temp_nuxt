export const useUtils = () => {
    const arrayColumn = (array: any[], column: string) => {
        if(array.length > 0)
            return array.map(item => item[column])
        return [];
    }

    const arrayCombine = (array1: any[], array2: any[]) => {
        const obj: any = {};  
         array1.forEach((key, index) => { 
            obj[key] = array2[index];
        }); 
        return obj;
    }

    const dateWithTimezone = (date: Date, timezone: number) => {
        // Create a Date object with the specified timezone
        const dateWithTimezone = new Date(date.getTime() + timezone * 60 * 60 * 1000);
        return dateWithTimezone;
    }

    const flipStatus = (status: number) => {
        return 1 - status;
    }

    const mysqlTimeStamp = () => {
        return dateWithTimezone(new Date(), -6).toISOString().slice(0, 19).replace('T', ' ');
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

    const parseString = (str: string) => {
        str = str.replace(/ /g, "_").toLowerCase();
        return removeSpecialChars(str);
    }

    const removeSpecialChars = (str: string) => {
        str = str.replace(/á/g, "a");
        str = str.replace(/é/g, "e");
        str = str.replace(/í/g, "i");
        str = str.replace(/ó/g, "o");
        str = str.replace(/ú/g, "u");
        return str;
    }

    return {
        arrayColumn,
        arrayCombine,
        flipStatus,
        mysqlTimeStamp,
        objectClean,
        parseString
    }
}