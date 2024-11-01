export const useUtils = () => {
    const arrayColumn = (array: any[], column: string) => {
        if(array.length > 0)
            return array.map(item => item[column])
        return [];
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

    return {
        arrayColumn,
        flipStatus,
        mysqlTimeStamp,
        objectClean
    }
}