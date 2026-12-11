import { useEffect } from "react";
import { useState } from "react";

import { getAllTradeSkills } from "../services/tradeSkillService";
import { createTradeSkill } from "../services/tradeSkillService";
import { updateTradeSkill } from "../services/tradeSkillService";
import { deleteTradeSkill } from "../services/tradeSkillService";

import { readError } from "../api/api";

function TradeSkillPage() {
    const [tradeSkills, setTradeSkills] = useState([]);
    const [name, setName] = useState("");
    const [editingId, setEditingId] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    const loadTradeSkills = () => {
        setLoading(true);
        setError("");

        getAllTradeSkills()
            .then((response) => {
                setTradeSkills(response.data);
            })
            .catch((error) => {
                setError(readError(error));
            })
            .finally(() => {
                setLoading(false);
            });
    };

    useEffect(() => {
        loadTradeSkills();
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        setMessage("");
        setError("");

        const data = { name: name };

        if (editingId === null) {
            createTradeSkill(data)
                .then((response) => {
                    setMessage(response.data);
                    setName("");
                    loadTradeSkills();
                })
                .catch((error) => {
                    setError(readError(error));
                });
        } else {
            updateTradeSkill(editingId, data)
                .then((response) => {
                    setMessage(response.data);
                    setName("");
                    setEditingId(null);
                    loadTradeSkills();
                })
                .catch((error) => {
                    setError(readError(error));
                });
        }
    };

    const handleEdit = (tradeSkill) => {
        setName(tradeSkill.name);
        setEditingId(tradeSkill.id);
        setMessage("");
        setError("");
    };

    const handleCancel = () => {
        setName("");
        setEditingId(null);
        setMessage("");
        setError("");
    };

    const handleDelete = (id) => {
        if (window.confirm("Are you sure you want to delete this trade skill?")) {
            setMessage("");
            setError("");

            deleteTradeSkill(id)
                .then((response) => {
                    setMessage(response.data);
                    loadTradeSkills();
                })
                .catch((error) => {
                    setError(readError(error));
                });
        }
    };

    return (
        <div>
            <h1>Trade Skills</h1>

            <h2>{editingId === null ? "Add Trade Skill" : "Edit Trade Skill"}</h2>

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter trade skill name"
                    required
                />

                <button type="submit">
                    {editingId === null ? "Add" : "Update"}
                </button>

                {editingId !== null && (
                    <button type="button" onClick={handleCancel}>
                        Cancel
                    </button>
                )}
            </form>

            {message && <p style={{ color: "green" }}>{message}</p>}
            {error && <p style={{ color: "red" }}>{error}</p>}

            <h2>All Trade Skills</h2>

            {loading ? (
                <p>Loading...</p>
            ) : (
                <table border="1" cellPadding="10">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {tradeSkills.map((tradeSkill) => (
                            <tr key={tradeSkill.id}>
                                <td>{tradeSkill.id}</td>
                                <td>{tradeSkill.name}</td>
                                <td>
                                    <button onClick={() => handleEdit(tradeSkill)}>
                                        Edit
                                    </button>

                                    <button onClick={() => handleDelete(tradeSkill.id)}>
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

export default TradeSkillPage;
