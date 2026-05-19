export default function noteReducer(notes, action) {
  switch (action.type) {
    case "add": {
      const payload = action.payload || {};
      return [
        ...notes,
        {
          id: payload.id ?? Date.now(),
          content: payload.content ?? "",
          createdAt: payload.createdAt ?? Date.now(),
        },
      ];
    }
    case 'update' : {
        return notes.map((n)=>{
            if(n.id === action.payload.id){
                return action.payload
            }else{
                return n;
            }
        })
    }
    case 'delete': {
      return notes.filter((n) => n.id !== action.payload);
    }
    default: {
        throw Error("Unknown action: "+action.type);
    }
  }
}
