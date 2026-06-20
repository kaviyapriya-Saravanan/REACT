import {useState, useEffect} from 'react';
import Course from './course';
import useFetch from './useFetch';
function CourseList(){
    const [coursesData,error] = useFetch('http://localhost:3000/courses'); 
    const [courses, setCourses] = useState([]);
    useEffect(() => {
        if(coursesData){
            setCourses(coursesData);
        }
    }, [coursesData]);
    function deleteCourse(id){
        fetch('http://localhost:3000/courses/${id}', {
            method: 'DELETE',
        })
        .then(() => {
            setCourses(courses.filter((course) => course.id !== id));
        })
        .catch((err) => console.log('Delete failed:',err));
    }
    if(!coursesData){  
    return (<>
        {!error && <p>Loading...</p>}        
        {error && <p>{error}</p>}  
    </>);
}
const courseList = courses.map((course,index) => (<Course key = {course.id} 
                                            name = {course.name}
                                            price = {course.price}
                                            image = {course.image} 
                                            rating = {course.rating}
                                            id = {course.id}
                                            delete = {deleteCourse}/>));
  return(
    <>
     {courseList}
    </>);
}
export default CourseList;
