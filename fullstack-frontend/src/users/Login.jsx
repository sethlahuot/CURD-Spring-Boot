import React from 'react'

export default function Login() {
  return (
    <div className='container w-25 mt-5 shadow-lg p-3 mb-5 bg-body rounded'>
      <form>
        <div className="form-group">
            <label for="exampleInputEmail1 w-25">UserName</label>
            <input type="text" className="form-control"  placeholder="Enter username"/>
        </div>
        <div className="form-group">
            <label for="exampleInputEmail1">Email address</label>
            <input type="email" className="form-control"  placeholder="Enter email"/>
        </div>
        <div className="form-group">
            <label for="exampleInputPassword1">Password</label>
            <input type="password" className="form-control"  placeholder="Password"/>
        </div>
        <button type="submit" className="btn btn-primary m-2">Login</button>
        <button type="submit" className="btn btn-primary m-2">Register</button>
    </form>
    </div>
  )
}
