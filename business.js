const persistance = require('./Persistence')

async function listAllCoursesLogic(){
    const courses = await persistance.getAllCourses()
    return courses
}

async function findCourseByCodeLogic(code){
    if(!code){
        throw new Error("Course code cannot be empty.")
    }
    const course = await persistance.findCourseByCode(code)
    return course

}

async function findCoursesWithMinCapacityLogic(cap){
    let courses = await persistance.GetCoursesWithMinCapacity(cap)
    return courses
}

async function updateCourseCapacityLogic(code, newCap){
    let output = await persistance.updateCourseCapacity(code, newCap)
    return output

}


module.exports = {
    listAllCoursesLogic,
    findCourseByCodeLogic,
    findCoursesWithMinCapacityLogic,
    updateCourseCapacityLogic
}