import React, { useEffect, useState } from 'react';
import { useLoaderData } from 'react-router';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import { getStoredDoctor } from '../utilities/addToDB';
import DoctorSingleCard from '../components/DoctorSingleCard';

const AppointmentList = () => {
    // wors case
    const [appointmentList, setAppointmentList] = useState([])

    const data = useLoaderData()
    // console.log(data)

    useEffect(() => {
        const storedDoctorData = getStoredDoctor()
        const convertedStoredDoctors = storedDoctorData.map(id => parseInt(id))
        const doctorAppointmentList = data.filter(doctor => convertedStoredDoctors.includes(doctor.id))

        // console.log(doctorAppointmentList)
        setAppointmentList(doctorAppointmentList)
    }, [data])
    return (
        <div>
            <ToastContainer />
            <Tabs>
                <TabList>
                    <Tab>Title 1</Tab>
                    <Tab>Title 2</Tab>
                </TabList>

                <TabPanel>
                    <h2>Doctor Appointment List: {appointmentList.length}</h2>
                    <h2>Doctor Appointment List: {appointmentList.eduction}</h2>
                    {
                        appointmentList.map(doctor => <DoctorSingleCard key={doctor.id} doctor={doctor}></DoctorSingleCard>)
                    }
                </TabPanel>
                <TabPanel>
                    <h2>Any content 2</h2>
                </TabPanel>
            </Tabs>
        </div>
    );
};

export default AppointmentList;