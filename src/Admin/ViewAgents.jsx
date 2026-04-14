import { useEffect, useState } from "react";
import axios from "axios";
import config from "../config";

export default function ViewAgents() {
    const [agents, setAgents] = useState([]);
    const [error, setError] = useState("");

    const displayAgents = async () => {
        try {
            const response = await axios.get(`${config.url}/admin/view/agents`);
            setAgents(response.data);
        } catch (err) {
            setError("Failed to fetch event agents data ... " + err.message);
        }
    };

    useEffect(() => {
        displayAgents();
    }, []);

    const deleteAgent = async (mid) => {
        try {
            const response = await axios.delete(`${config.url}/admin/delete/agent?aid=${mid}`);
            alert(response.data);
            displayAgents(); 
        } catch (err) {
            console.log(err);
            setError("Unexpected Error Occurred... " + err.message);
            alert("Deletion failed: " + err.message);
        }
    };

    return (
        <div style={{ padding: "20px" }}>
            <h3 style={{ textAlign: "center", color: "black", fontWeight: "bolder" }}>
                <u>View All Event Agents</u>
            </h3>

            {error ? (
                <p style={{ textAlign: "center", fontSize: "18px", fontWeight: "bold", color: "red" }}>
                    {error}
                </p>
            ) : agents.length === 0 ? (
                <p style={{ textAlign: "center", fontSize: "18px", fontWeight: "bold", color: "red" }}>
                    No Event Agents Data Found
                </p>
            ) : (
                <table style={{ width: "100%", borderCollapse: "collapse", marginTop: "20px" }} border="1">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Gender</th>
                            <th>DOB</th>
                            <th>Email</th>
                            <th>Username</th>
                            <th>Mobile No</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {agents.map((agent) => (
                            <tr key={agent.id}>
                                <td>{agent.id}</td>
                                <td>{agent.name}</td>
                                <td>{agent.gender}</td>
                                <td>{agent.dob}</td>
                                <td>{agent.email}</td>
                                <td>{agent.username}</td>
                                <td>{agent.mobileno}</td>
                                <td>
                                    <button
                                        style={{ padding: "5px 10px", backgroundColor: "red", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}
                                        onClick={() => deleteAgent(agent.id)}
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}
