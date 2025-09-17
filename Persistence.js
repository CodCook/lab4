const fs = require('fs').promises

async function readCoursesFile(){
    let raw = await fs.readFile('courses.json', 'utf8')
    return JSON.parse(raw)
}

async function writeCoursesFile(data){
    let newData = JSON.stringify(data)
    await fs.writeFile('courses.json', newData)
}

async function getAllCourses(){
    return await readCoursesFile()
}

async function findCourseByCode(code){
    let data = await readCoursesFile()
    return data.find(c => c.code === code)
}

async function GetCoursesWithMinCapacity(cap){
    let data = await readCoursesFile()
    return await data.filter(c => c.capacity >= cap)

}

async function updateCourseCapacity(code, newCap)