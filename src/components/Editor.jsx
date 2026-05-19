export default function Editor({ activeNote, handleOnUpdate }) {
  return (
    <div>
      <textarea
        value={activeNote ? activeNote.content : ""}
        onChange={(e) => {
          handleOnUpdate({ ...(activeNote || {}), content: e.target.value });
        }}
      />
    </div>
  );
}
