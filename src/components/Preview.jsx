import ReactMarkdown from 'react-markdown';

export default function Preview({activeNote}){
    if(!activeNote){
        return(
            <p>Select a note to preview</p>
        )
    }
    return(
        <ReactMarkdown>{activeNote ? activeNote.content : ''}</ReactMarkdown>
    )
}