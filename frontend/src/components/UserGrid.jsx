// components/UserGrid.jsx
import React from 'react'
import { AgGridReact } from 'ag-grid-react';
import { AllCommunityModule, ModuleRegistry } from 'ag-grid-community';
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-alpine.css';
ModuleRegistry.registerModules([AllCommunityModule]);

import APIUser from '../services/userService';

const UserGrid = ({ users, getUsers }) => {

    const updateRole = async (userId, newRole) => {
        try {
            await APIUser.put(`/users/${userId}/role`, { role: newRole });
            getUsers(); // Refresh the user list
        } catch (error) {
            console.error("Error updating user role:", error);
        }
    };

    const approveUser = async (userId) => {
        try {
            await APIUser.put(`/users/${userId}/approve`);
            getUsers(); // Refresh the user list
        } catch (error) {
            console.error("Error approving user:", error);
        }
    };

    const deleteUser = async (userId) => {
        try {
            await APIUser.delete(`/users/${userId}`);
            getUsers(); // Refresh the user list
        } catch (error) {
            console.error("Error deleting user:", error);
        }
    };

    const RoleCell = (params) => {
        return (
            <select
                value={params.data.role}
                onChange={(e) => updateRole(params.data._id, e.target.value)}
            >
                <option value="guest">Guest</option>
                <option value="user">User</option>
                <option value="admin">Admin</option>
            </select>
        );
    }

    const ActionCell = (params) => {
        return (
            <div>
                {params.data.status === "pending" && (
                    <button className='btn btn-sm btn-success me-2' onClick={() => approveUser(params.data._id)}>Approve</button>
                )}
                <button className='btn btn-sm btn-danger' onClick={() => deleteUser(params.data._id)}>Delete</button>
            </div>
        );
    }

    const columnDefs = [
        { headerName: "Name", field: "name", sortable: true, filter: true },
        { headerName: "Email", field: "email", sortable: true, filter: true },
        { headerName: "Role", field: "role", sortable: true, filter: true },
        { headerName: "Created At", field: "createdAt", sortable: true, filter: true },
        // { headerName: "Updated At", field: "updatedAt", sortable: true, filter: true },
        { headerName: "Status", field: "status", sortable: true, filter: true, cellRendererFramework: (params) => {
            return (
                <span className={params.value === "active" ? "text-success" : "text-danger"}>
                    {params.value}
                </span>
            )
        }},
        { headerName: "Actions", field: "actions", cellRenderer: (params) => {
            return (
                <div>
                    <button className='btn btn-sm btn-primary me-2' onClick={() => handleEdit(params.data)}>Edit</button>
                    <button className='btn btn-sm btn-danger' onClick={() => handleDelete(params.data)}>Delete</button>
                </div>
            )}
        }
    ];
    return (
        <div className='ag-theme-alpine' style={{ height: 400, width: "100%" }}>
            <AgGridReact
                rowData={users}
                columnDefs={columnDefs}
                pagination={true}
                paginationPageSize={10}
            />
        </div>
    )
}

export default UserGrid