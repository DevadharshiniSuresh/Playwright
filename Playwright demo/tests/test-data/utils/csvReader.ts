import fs from 'fs'; //file system module
import {parse} from 'csv-parse/sync'; //csv parsing library
import path from 'path'; //path module for handling file paths
export function readCSV(filePath: string){
    // const fullpath = path.resolve(filePath); //resolve the full file path
    const fileContent = fs.readFileSync(filePath, 'utf-8'); //read the file content
    const records = parse(fileContent, {
        columns: true, //treat the first row as column names
        skip_empty_lines: true //skip empty lines in the csv file
    });
    return records; //return the parsed records as an array of objects
}
