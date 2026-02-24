export default function MyButton ({text, onSmash}) {
    function handleClick(e) {
        console.info(e);
        alert(onSmash);
    }
    return (
        <button onClick={onSmash}>{text}</button>
    )
}