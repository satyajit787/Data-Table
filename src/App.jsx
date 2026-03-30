import React, { useEffect, useState } from 'react'
import axios from "axios";
import './App.css'

const App = () => {

  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");
  const [city, setCity] = useState("");
  const [sort, selectedSort] = useState("");

  const show = async () => {
    const res = await axios.get('https://jsonplaceholder.typicode.com/users');
    const result = res.data;
    setData(result)
  }
  useEffect(() => {
    show()
  }, [])

  function searchName(event) {
    setSearch(event.target.value)
  }

  function selectCity(event) {
    setCity(event.target.value)
  }

  const cities = data.map((users) => {
    return users.address.city
  })

  function selectSort(event) {

    console.log(event.target.value)

    selectedSort(event.target.value)
  }

  const filterData = data
    .filter((users) => {

      var searched = search.toUpperCase()
      var userName = users?.name?.toUpperCase()
      return userName.includes(searched)
    }).filter((users) => {
      return users?.address?.city.includes(city)
    }).sort((a, b) => {
      if (sort == 'asc') {
        return a.username.localeCompare(b.username)
      }
      else if (sort == 'desc') {
        return b.username.localeCompare(a.username)
      }
      else {
        return true
      }
    })

  return (
    <div className='container'>
      <div className="row mt-5">
        <div className="col-lg-4">
          <input type="search" className='form-control' placeholder='enter username'
            onChange={searchName}
          />
        </div>
        <div className="col-lg-4">
          <select className='form-select' onChange={selectCity}>
            <option value="">-- select city --</option>
            {
              cities.map((city,index) => (
                <option key={index} value={city}>{city}</option>
              ))
            }
          </select>
        </div>
        <div className="col-lg-4">
          <select className='form-select' onChange={selectSort}>
            <option value="">-- select username --</option>
            <option value="asc">A-Z</option>
            <option value="desc">Z-A</option>

          </select>
        </div>
      </div>
      <table className='table table-hover table-striped table-success mt-5'>
        <thead className='table-dark'>
          <tr>
            <th>s.no</th>
            <th>name</th>
            <th>username</th>                 
            <th>email</th>
            <th>city</th>
            <th>phone</th>
          </tr>
        </thead>
        <tbody>
          {
            filterData.map((users, index) => {
              return (
                <tr key={index}>
                  <td>{index + 1}</td>
                  <td>{users?.name}</td>
                  <td>{users?.username}</td>
                  <td>{users?.email}</td>
                  <td>{users?.address?.city}</td>
                  <td>{users?.phone}</td>
                </tr>
              )
            })
          }
        </tbody>
      </table>
    </div>
  )
}

export default App
