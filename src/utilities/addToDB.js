// import { toast } from "react-toastify";

// const getStoredDoctor = () => {
//     const storedDoctorSTR = localStorage.getItem('appointmentList')

//     if(storedDoctorSTR){
//         const storedDoctorData = JSON.parse(storedDoctorSTR)
//         return storedDoctorData;
//     }
//     else{
//         return []
//     }
// }


// const addToStordDB = (id)=>{
//     const storedDoctorData = getStoredDoctor()

//     if(storedDoctorData.includes(id)){
//         // console.log('hello')
//         // alert('bhai ei id already exist')
//         toast.warn('already added this doctor in your appointment list')
//         return false
//     }
//     else{
//         storedDoctorData.push(id)
//         // console.log(storedDoctorData)
//         const data = JSON.stringify(storedDoctorData)
//         localStorage.setItem('appointmentList', data)
//         toast.success(`added ${id}`)
//         return true
//         }

// }

// export {addToStordDB, getStoredDoctor};