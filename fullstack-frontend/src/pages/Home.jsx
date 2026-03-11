import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Link, useParams } from 'react-router-dom';

export default function Home() {

    const [users, setUsers] =useState([]);

    const {id} = useParams();

    useEffect(() => {
        loadUsers();
    }, []);

    const loadUsers = async () => {
        const result = await axios.get("http://localhost:8080/getuser")
        setUsers(result.data);
    };

    const deleteUser = async id => {
        await axios.delete(`http://localhost:8080/getuser/${id}`);
        loadUsers();
    };

  return (
    <div className='container'>
      <div className='py-4'>
        <table className="table shadow-lg p-3 mb-5 bg-body rounded">
            <thead>
                <tr>
                    <th scope="row">ID</th>
                    <th scope="row">Name</th>
                    <th scope="row">Username</th>
                    <th scope="row">Email</th>
                    <th scope="row">Action</th>
                </tr>
            </thead>
            <tbody>
                {users.map((user, index)=>(
                    <tr>
                        <th scope="row" key={index}>{index + 1}</th>
                        <td>{user.name}</td>
                        <td>{user.username}</td>
                        <td>{user.email}</td>
                        <td>
                            <Link to={`/getuser/${user.id}`} className='btn btn-primary mx-2'>View</Link>
                            <Link to={`/edituser/${user.id}`} className='btn btn-outline-primary mx-2'>Edit</Link>
                            <button className='btn btn-danger mx-2' onClick={()=>deleteUser(user.id)}>Delete</button>
                        </td>
                    </tr>
                    ))}
            </tbody>
        </table>
      </div>
    </div>
  )
}
