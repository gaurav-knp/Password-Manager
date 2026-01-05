import { v4 as uuidv4 } from "uuid";
import { useState, useEffect } from 'react'
import { ToastContainer, toast } from 'react-toastify';

const Manager = () => {
  const [form, setform] = useState({ URL: "", user: "", password: "" });
  const [formArray, setformArray] = useState([]);

  useEffect(() => {
    async function fetchdata() {
      let a = await fetch("http://localhost:3000/get");
      let res = await a.json();
      setformArray(res);
    }
    fetchdata();
  }, []);

  /* const savels = () => {
    localStorage.setItem("passwords", JSON.stringify(formArray));
  } */

  const saveHandler = async () => {
    if (form.URL.length > 3 && form.user.length > 3 && form.password.length > 3) {
      let s = await fetch("http://localhost:3000/save", {
        method: "POST",
        headers: {
          "Content-type": "application/json"
        },
        body: JSON.stringify(form)
      })
      let res = await s.json();
      if (res) {
        setform({ URL: "", user: "", password: "" })
        setformArray([...formArray, form])
        toast("Password saved!")
      }
    } else {
      alert("Minimun length of entries is 4 characters");
    }
  }

  const changeHandler = (e) => {
    setform({ ...form, [e.target.name]: e.target.value })
  }

  const editHandler = async(id) => {
    let r = formArray.find((item) => item._id === id);
    setform({ URL: r.URL, user: r.user, password: r.password });
    let a = await fetch("http://localhost:3000/del",{
      method : "POST",
      headers : {
        "Content-type" : "application/json"
      },
      body : JSON.stringify({id})
    })
    let res = await a.json();
    if(res){
      setformArray(formArray.filter((item) => item._id !== id));
    }
  }

  const deleteHandler = async(id) => {
    confirm("Do you want to delete password ?");
    let r = await fetch("http://localhost:3000/delete",{
      method : "DELETE",
      headers : {
        "Content-type" : "application/json"
      },
      body : JSON.stringify({id})
    })
    let res = await r.json();
    if(res){
      toast("Password deleted !")
      setformArray(formArray.filter((item)=> item._id != id))
    }else{
      alert("Try Again!");
    }
  }

  const copyHandler = (text) => {
    toast("Copied to clipboard");
    navigator.clipboard.writeText(text);
  }
  return (
    <>
      <ToastContainer />
      <div className="absolute inset-0 -z-10 h-full w-full bg-white bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] bg-size-[6rem_4rem]"><div className="absolute bottom-0 left-0 right-0 top-0 bg-[radial-gradient(circle_500px_at_50%_200px,#C9EBFF,transparent)]"></div></div>
      <div className='container mx-auto p-4'>
        <h1 className='text-3xl font-bold text-center'><span className='text-blue-400'>&lt;</span>Pass<span className='text-blue-400'>OP/&gt;</span></h1>
        <p className='text-center'>Your own password Manager</p>
        <div className='my-4'>
          <div className='my-6'>
            <input type="text" placeholder='Enter the website URL' className='py-1 px-3 border border-blue-600 rounded-full w-full' name="URL" value={form.URL} onChange={changeHandler} />
          </div>
          <div className='flex gap-3 my-6 flex-col md:flex-row'>
            <input type="text" name="user" value={form.user} placeholder='Enter Username' className='py-1 px-3 border border-blue-600 rounded-full w-full md:w-2/3' onChange={changeHandler} />
            <input type="password" name="password" value={form.password} placeholder='Enter Password' className='py-1 px-3 border border-blue-600 rounded-full w-full md:w-1/3' onChange={changeHandler} />
          </div>
          <button type="submit" className='border border-blue-600 py-1 px-4 rounded-full bg-blue-400 relative left-[50%] translate-x-[-50%] cursor-pointer' onClick={saveHandler}>Save</button>
        </div>
        <div className='my-5'>
          <h1 className='font-bold text-lg my-3'>Your Passwords</h1>
          {formArray.length == 0 && <div>No passwords to show</div>}
          {formArray.length != 0 && <div><table className=' table-auto bg-blue-50 w-full rounded-sm overflow-hidden '>
            <thead className='bg-blue-200'>
              <tr>
                <th className='w-1/4 p-2'>Site</th>
                <th className='w-1/4 p-2'>User</th>
                <th className='w-1/4 p-2'>Password</th>
                <th className='w-1/4 p-2'>Actions</th>
              </tr>
            </thead>
            <tbody>
              {
                formArray.map((item) => {
                  return (
                    <tr key={item.URL}>
                      <td className='text-center p-2'><a href={item.URL} target='_blank'>{item.URL} </a><i className="fa-regular fa-copy hover:cursor-pointer" onClick={() => copyHandler(item.URL)}></i></td>
                      <td className='text-center p-2'>{item.user} <i className="fa-regular fa-copy hover:cursor-pointer" onClick={() => copyHandler(item.user)}></i></td>
                      <td className='text-center p-2'>{"*".repeat(item.password.length)} <i className="fa-regular fa-copy hover:cursor-pointer" onClick={() => copyHandler(item.password)}></i></td>
                      <td className='text-center p-2 flex gap-3 justify-center md:flex-row flex-col'>
                        <button type="button" className='px-3 rounded-md bg-blue-950 text-white' onClick={() => editHandler(item._id)}>Edit</button>
                        <button type="button" className='px-3 rounded-md bg-blue-950 text-white' onClick={() => deleteHandler(item._id)}>Delete</button>
                      </td>
                    </tr>
                  )
                })
              }
            </tbody>
          </table></div>}

        </div>
      </div>
    </>
  )
}

export default Manager