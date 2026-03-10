import React, { useEffect, useState } from 'react'


const Report = () => {
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [hours, setHours] = useState("");
    const [date, setDate] = useState("");
    const [reports, setReports] = useState([]);
    const [filterDate, setFilterDate] = useState("");

    const fetchReports = async () => {
        try {
            const res = await fetch("http://localhost:3000/api/reports");
            const data = await res.json();
            console.log(data);

            setReports(data);
        } catch (err) {
            console.log(err);
        }
    };

    const fetchReportsByDate = async (dateValue) => {
        try {

            let res = await fetch(`http://localhost:3000/api/reports/${dateValue}`);
            let data = await res.json();
            setReports(data);
        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        fetchReports();
    }, []);

    useEffect(() => {
        if (filterDate) {
            fetchReportsByDate(filterDate);
        } else {
            fetchReports();
        }
    }, [filterDate]);

    const handleFormSubmit = async (e) => {
        e.preventDefault();
        if (!name || !description || !date || !hours) return;
        try {
            const response = await fetch("http://localhost:3000/api/reports", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name, description, date, hours: Number(hours), }),
            });
            setName("");
            setDescription("");
            setHours("");
            setDate("");
            fetchReports();
        } catch (err) {
            console.log(err);
        }
    };

    return (
        <div className="max-w-3xl mx-auto mt-8 p-4 bg-white rounded shadow">
            <h2 className="text-xl font-bold mb-4">Submit Daily Report</h2>
            <form className="flex flex-col md:flex-row items-center gap-4 mb-8" onSubmit={handleFormSubmit}>
                <input type="text" placeholder="Employee Name" className="border rounded px-2 py-1 w-full md:w-auto" value={name} onChange={(e) => setName(e.target.value)} required />
                <input type="text" placeholder="Task Description" className="border rounded px-2 py-1 w-full md:w-auto" value={description} onChange={(e) => setDescription(e.target.value)} required />
                <input type="number" min={0} placeholder="Hours Worked" className="border rounded px-2 py-1 w-28" value={hours} onChange={(e) => setHours(e.target.value)} required />
                <input type="date" className="border rounded px-2 py-1" value={date} onChange={(e) => setDate(e.target.value)} required />
                <button type="submit" className="bg-blue-400 text-white px-4 py-1 rounded hover:bg-blue-500 transition">Submit </button>
            </form>

            <div className="mb-4 flex items-center gap-2">
                <label htmlFor="filter-date" className="font-medium">Filter by date:</label>
                <input id="filter-date" type="date" className="border rounded px-2 py-1" value={filterDate} onChange={(e) => setFilterDate(e.target.value)} />
                {filterDate && (
                    <button className="ml-2 px-2 py-1 text-sm bg-gray-200 rounded hover:bg-gray-300" onClick={() => setFilterDate("")}>Reset</button>
                )}
            </div>

            <div className="overflow-x-auto">
                <table className="min-w-full border border-gray-300">
                    <thead>
                        <tr className="bg-gray-100">
                            <th className="py-2 px-4 border">Employee Name</th>
                            <th className="py-2 px-4 border">Task Description</th>
                            <th className="py-2 px-4 border">Hours Worked</th>
                            <th className="py-2 px-4 border">Date</th>
                        </tr>
                    </thead>
                    <tbody>
                        {reports.length === 0 ? (
                            <tr>
                                <td colSpan="4" className="py-2 px-4 text-center">No reports found</td>
                            </tr>
                        ) : (
                            reports.map((report) => (
                                <tr key={report._id} className="hover:bg-gray-50">
                                    <td className="py-2 px-4 border">{report.name}</td>
                                    <td className="py-2 px-4 border">{report.description}</td>
                                    <td className="py-2 px-4 border">{report.hours}</td>
                                    <td className="py-2 px-4 border">{report.date ? new Date(report.date).toLocaleDateString() : ""}</td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Report;



