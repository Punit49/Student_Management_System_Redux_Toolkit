import React from 'react'
import { Trash2, Plus } from "lucide-react";
import { useDispatch } from "react-redux";
import { toggleForm } from '../redux/features/Form';

const Header = () => {
    const dispatch = useDispatch();

    return (
        <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-white">Student Management</h1>
        <button onClick={() => {
            dispatch(toggleForm());
        }} className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg">
            <Plus size={18} />
            Add Student
        </button>
        </div>
    );
}

export default Header
