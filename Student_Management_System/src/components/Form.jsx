import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { toggleForm } from "../redux/features/Form";
import { useForm } from "react-hook-form";
import { addStudent, updateStudent } from "../redux/features/Students";
import { setUpdateUser } from "../redux/features/UpdateUser";
import { nanoid } from "nanoid";

const Form = () => {

    const updateUser = useSelector(state => state.updateUser.updateUser);
    console.log("updateUser", updateUser);

    const {register, formState: {errors}, handleSubmit, reset} = useForm({
        mode: "all", 
        defaultValues: updateUser
    });
    const dispatch = useDispatch();

    const formHandler = (data) => {
        if(!updateUser){
            data.id = nanoid();
            dispatch(addStudent(data));
        } else {
            dispatch(setUpdateUser(null));
            dispatch(updateStudent(data));
        }
        reset();
        dispatch(toggleForm())
    }

    return (
        <div className="fixed inset-0 z-[9999] overflow-y-auto bg-black/70 backdrop-blur-sm">
        <div className="flex min-h-screen items-start justify-center p-6 md:items-center">
            <div className="w-full max-w-lg rounded-3xl border border-zinc-700 bg-zinc-900 p-6 shadow-[0_25px_80px_rgba(0,0,0,0.7)]">
            <h2 className="text-2xl font-bold text-white">
                Add Student
            </h2>

            <p className="mt-2 text-sm text-zinc-400">
                Enter the student's information below.
            </p>

            <form onSubmit={handleSubmit(formHandler)} className="mt-8 space-y-5">
                <div>
                <label className="mb-2 block text-sm font-medium text-zinc-300">
                    Name
                </label>

                <input
                    {...register("name", {
                        required: "Name is Required"
                    })}
                    type="text"
                    placeholder="John Doe"
                    className="w-full rounded-xl border border-zinc-700 bg-zinc-800 px-4 py-3 text-sm text-white placeholder:text-zinc-500 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                />
                {errors.name && 
                    <p className="text-red-600">{errors.name.message}</p>
                }
                </div>

                <div>
                <label className="mb-2 block text-sm font-medium text-zinc-300">
                    Email
                </label>

                <input
                    {...register("email", {
                        required: "Email can't be empty"
                    })}
                    type="email"
                    placeholder="john@example.com"
                    className="w-full rounded-xl border border-zinc-700 bg-zinc-800 px-4 py-3 text-sm text-white placeholder:text-zinc-500 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                />
                {errors.email && 
                    <p className="text-red-600">{errors.email.message}</p>
                }
                </div>

                <div>
                <label className="mb-2 block text-sm font-medium text-zinc-300">
                    Course
                </label>

                <input
                    {...register("course", {
                        required: "Course Name is Required"
                    })}
                    type="text"
                    placeholder="Computer Science"
                    className="w-full rounded-xl border border-zinc-700 bg-zinc-800 px-4 py-3 text-sm text-white placeholder:text-zinc-500 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                />
                {errors.course && 
                    <p className="text-red-600">{errors.course.message}</p>
                }
                </div>

                <div>
                <label className="mb-2 block text-sm font-medium text-zinc-300">
                    Grade
                </label>

                <input
                    {...register("grade", {
                        required: "Grade is required"
                    })}
                    type="text"
                    placeholder="A+"
                    className="w-full rounded-xl border border-zinc-700 bg-zinc-800 px-4 py-3 text-sm text-white placeholder:text-zinc-500 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                />
                {errors.grade && 
                    <p className="text-red-600">{errors.grade.message}</p>
                }
                </div>

                <div className="flex flex-col-reverse gap-3 pt-4 sm:flex-row">
                <button
                    onClick={() => {
                        dispatch(toggleForm())
                    }}
                    type="button"
                    className="flex-1 rounded-xl border border-zinc-700 bg-zinc-800 py-3 font-medium text-zinc-300 transition hover:bg-zinc-700 hover:text-white"
                >
                    Cancel
                </button>

                <button
                    type="submit"
                    className="flex-1 rounded-xl bg-blue-600 py-3 font-medium text-white transition hover:bg-blue-500 active:scale-95"
                >
                    Save Student
                </button>
                </div>
            </form>
            </div>
        </div>
        </div>
    );
};

export default Form;