import React from 'react'
import { Pencil, Trash2 } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { setUpdateUser } from '../redux/features/UpdateUser';
import { toggleForm } from '../redux/features/Form';
import { deleteStudent } from '../redux/features/Students';

const StudentRow = ({student}) => {
    const dispatch = useDispatch();

    return (
        <tr className="border-t border-gray-100 text-white">
        <td className="px-4 py-3 font-medium">{student.name}</td>
        <td className="px-4 py-3">{student.email}</td>
        <td className="px-4 py-3">{student.course}</td>
        <td className="px-4 py-3">{student.grade}</td>
        <td className="px-4 py-3">
            <div className="flex justify-end gap-2">
            <button onClick={() => {
                dispatch(toggleForm());
                dispatch(setUpdateUser(student));
            }} className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded">
                <Pencil size={16} />
            </button>
            <button onClick={() => {
                dispatch(deleteStudent(student.id));
            }} className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded">
                <Trash2 size={16} />
            </button>
            </div>
        </td>
        </tr>
    );
}

export default StudentRow
