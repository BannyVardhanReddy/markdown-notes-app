import { useEffect, useState, useReducer } from "react";
import noteReducer from "./reducers/noteReducer";
import SideBar from "./components/SideBar";
import Editor from "./components/Editor";
import Preview from "./components/Preview";

export default function App() {
  
  const initialState = JSON.parse(localStorage.getItem("notes")) || [];

  const [notes, dispatch] = useReducer(noteReducer, initialState);
  const [activeId, setActiveId] = useState(null);

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  const activeNote = notes.find((n) => n.id === activeId);

  const handleOnAdd = () => {
    const id = Date.now();
    dispatch({
      type: "add",
      payload: {
        id,
        content: "",
        createdAt: id,
      },
    });
    setActiveId(id);
  };

  const handleOnUpdate = (updatedNode) => {
    dispatch({
      type: "update",
      payload: updatedNode,
    });
  };

  const handleOnDelete = (id) => {
    dispatch({
      type: "delete",
      payload: id,
    });
    if (activeId === id) {
      setActiveId(null);
    }
  };

  return (
    <>
      <SideBar
        notes={notes}
        handleOnAdd={handleOnAdd}
        handleOnDelete={handleOnDelete}
        setActiveId = {setActiveId}
      />
      <Editor 
        activeNote = {activeNote}
        handleOnUpdate = {handleOnUpdate}
      />
      <Preview activeNote={activeNote}/>

    </>
  );
}
