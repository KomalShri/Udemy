const Exceljs = require('exceljs');
const {test,expect} = require('@playwright/test');

async function writeExcel(searchText,replaceText,change,filePath){

    const workbook = new Exceljs.Workbook();
    await workbook.xlsx.readFile(filePath);
    const worksheet  = workbook.getWorksheet('Sheet1');
    
    const output =await readExcel(worksheet,searchText,change);
    const cell = worksheet.getCell(output.row,output.column+change.colChange);
    cell.value = replaceText;
    await workbook.xlsx.writeFile(filePath);
    
}

async function readExcel(worksheet,searchText) {
    
    let output = { row: -1, column: -1}
    worksheet.eachRow( (row, rowNumber) => {  
        row.eachCell( (cell, cellNumber) => {  
            if(cell.value === searchText) {
                output.row = rowNumber
                output.column = cellNumber
            };
            
        })
    })
    return output;
}

//writeExcel("Mango", 350,{rowChange:0,colChange:2},"/Users/padar/Downloads/download.xlsx");


test ('upload donwload excel',async ({page})=>{
    const textSearch = "Mango";
    const updateValue = '480';
    await page.goto("https://rahulshettyacademy.com/upload-download-test/index.html");
    
    const downlaodPromise = page.waitForEvent('download');
    await page.getByRole('button', {name: 'Download'}).click();
    await downlaodPromise;
    const filePath ="/Users/padar/Downloads/download.xlsx" ; 

    writeExcel(textSearch, updateValue,{rowChange:0,colChange:2},filePath);
    await page.locator('#fileinput').click();
    await page.locator('#fileinput').setInputFiles(filePath);
    const textLocator = await page.getByText(textSearch);
    const desiredRow = await page.getByRole('row').filter({has : textLocator });
    await expect(desiredRow.locator('#cell-4-undefined')).toContainText(updateValue);
});