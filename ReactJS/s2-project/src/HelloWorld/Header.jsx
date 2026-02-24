export function Header(props) {
  return (
    <>
    <h1 style={{color: "red",backgroundColor: "aqua"}}>{props.text.toUpperCase()}</h1>
    <h1>{props.title}</h1>
    <h1>{props.subtitle}</h1>
   
    </>
);
}
