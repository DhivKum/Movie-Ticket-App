

const fileSystem = require('fs');

//Read
// fileSystem.readFile('f1.txt', 'utf-8', (err, data) => {
//     if(err)
//     {
//         console.error(err);
//     }
//     console.log(data);
// })

// const myDes = "I am a Software Engineer"

// //Write
// fileSystem.writeFile('f4.txt', myDes, (err) => {
//     if(err)
//     {
//         console.error(err);
//     }
//     console.log("File Written Successfully");
// })

// //Update
// const updatedContent = " I am a Mom & Software Engineer";

// fileSystem.appendFile('f4.txt', updatedContent, (err)=> {
//     if(err)
//     {
//         console.error(err);
//     }
//     console.log("Updated the file Successfully");
// })

// //delete

// fileSystem.unlink('f4.txt', (err) => {
//     if(err)
//     {
//         console.error(err);
//     }
//     console.log("file deleted")
// })

// //rename

// fileSystem.rename('f2.txt', 'asdf.txt', (err) => {
//     if(err){
//         console.error(err);
//     }
//     console.log("File Renamed")
// })

//Stats
fileSystem.stat('f1.txt', (err, statsasdf) => {
    if(err)
    {
        console.error(err);
    }
    console.log(statsasdf.size);

})