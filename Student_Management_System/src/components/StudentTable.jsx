import React from "react";
import StudentRow from "./StudentRow";
import { useSelector } from "react-redux";
import { nanoid } from "nanoid";

const StudentTable = () => {
    
    const students = useSelector(state => state.students.Students);

    return (
        <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 shadow-xl text-white">
        <div className="overflow-x-auto">
            <table className="min-w-[800px] w-full text-left">
            <thead className="bg-zinc-800 text-zinc-300 uppercase text-sm tracking-wide">
                <tr>
                <th className="px-6 py-4 font-semibold">Name</th>
                <th className="px-6 py-4 font-semibold">Email</th>
                <th className="px-6 py-4 font-semibold">Course</th>
                <th className="px-6 py-4 font-semibold">Grade</th>
                <th className="px-6 py-4 text-right font-semibold">
                    Actions
                </th>
                </tr>
            </thead>

            <tbody className="divide-y divide-zinc-800">
                {
                    students.map((stu) => {
                        return <StudentRow key={nanoid()} student={stu} />
                    })
                } 
            </tbody>
            </table>
            {
                !students.length && <p className="p-5 text-xl">No Students yet</p>
            }
        </div>
        </div>
    );
};

export default StudentTable;