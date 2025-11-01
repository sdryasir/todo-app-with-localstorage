import React, {useEffect, useState} from 'react'

function Todo() {
  
  const [todo, setTodo] = useState({
    id:null,
    title:'',
    completed:false
  })

  const [todoList, setTodoList] = useState(JSON.parse(localStorage.getItem('listItems')) || []);

  const handleChange = (e)=>{
    const newTodo = {
        id:Date.now(),
        title:e.target.value,
        completed:false
    }
    setTodo(newTodo)
  }

  const handleSave = ()=>{
    setTodoList([...todoList, todo])
  }

  useEffect(()=>{
    localStorage.setItem('listItems', JSON.stringify(todoList))
  }, [todoList])


  const handleCompletion = (item)=>{
    const updatedList = todoList.map((i)=> i.id == item.id ? {...i, completed: !i.completed} : i)
    setTodoList(updatedList);
  }

  return (
    <div className='container mt-5'>
        <div className="mb-3 w-50 mx-auto">
            <input type="text" onChange={handleChange} className="form-control" id="todo" placeholder="Enter title here..."/>
            <button type="button" onClick={handleSave} className="btn btn-success w-100 mt-3">Save Todo</button>
        </div>
        <ul className="list-group w-50 mx-auto">
            <li className="list-group-item active">Todo Items</li>
            {
                todoList.map((todoItem, idx)=>{
                    return (
                        <li className="list-group-item d-flex justify-content-between align-items-center">
                            <div>
                                <input id={`chkbx-${idx}`} type="checkbox" checked={todoItem.completed ? true:false} className='me-2' />
                                <label onClick={()=>handleCompletion(todoItem)} htmlFor={`chkbx-${idx}`} style={{textDecoration:todoItem.completed ? 'line-through': ''}}>{todoItem.title}</label>
                            </div>
                            <div className="btn-wrapper">
                                <button className='btn btn-warning me-2'>Edit</button>
                                <button className='btn btn-danger'>delete</button>
                            </div>
                        </li>
                    )
                })
            }
            
        </ul>
    </div>
  )
}

export default Todo