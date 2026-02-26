import fs from "fs/promises";

async function readData(){
    try{
        const data = await fs.readFile("data.txt", "utf-8");
        console.log("Data from file: ", data);
    } catch(err){
        console.log("error: ", err.message)
    }
}


function saveData(mydata){
    try{
        fs.writeFile("data.txt", mydata);
        console.log("Data saved successfully");
    } catch(err){
        console.error("error: ", err.message)
    }
}

readData();
saveData("This is some new data to be saved in the file");
readData();
