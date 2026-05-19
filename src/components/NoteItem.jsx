export default function NoteItem({ id, title, handleOnDelete, setActiveId }) {
    return(
        <div>
            <p onClick={() => setActiveId(id)}>{title}</p>
            <button onClick={() => {
                handleOnDelete(id);
            }}
            >Delete</button>
        </div>
    );
}