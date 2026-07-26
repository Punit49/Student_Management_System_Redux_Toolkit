import React from "react";
import Header from "./components/Header";
import StudentTable from "./components/StudentTable";
import Form from "./components/Form";
import { useSelector } from "react-redux";


const App = () => {

    const formState = useSelector(state => state.formChange)
    const students = useSelector(state => state.students)
    // console.log(formState);
    // console.log(students);

    return (
      <div className="relative min-h-screen overflow-hidden bg-[#09090B]">
        <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-violet-600/20 blur-[140px]" />
        <div className="absolute top-1/3 -right-40 h-[28rem] w-[28rem] rounded-full bg-cyan-500/20 blur-[140px]" />
        <div className="absolute bottom-0 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-indigo-600/20 blur-[140px]" />

        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:50px_50px]" />

        <main className="relative z-10 max-w-6xl mx-auto px-6 py-10">
          <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8 shadow-[0_20px_80px_rgba(0,0,0,0.45)]">
            <Header />

            <div className="mt-8">
              <StudentTable />
            </div>

          </div>
        </main>

        {
          formState.isFormOpen && <Form />
        }
      </div>
    );
};

export default App;