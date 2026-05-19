import NoteItem from "./NoteItem";

export default function SideBar({ notes , handleOnAdd, handleOnDelete, setActiveId}) {
  return (
    <>    
      <h4>Markdown Notes</h4>
      <button onClick={handleOnAdd}>+New Markdown</button>
      {notes.map((n) => {
        const title = n.content.split("\n")[0] || "Untitled";
        return <NoteItem     
          key = {n.id}
          id = {n.id}
          title={title}
          handleOnDelete = {handleOnDelete}
          setActiveId = {setActiveId}
        ></NoteItem>;
      })}
    </>
  );
}
