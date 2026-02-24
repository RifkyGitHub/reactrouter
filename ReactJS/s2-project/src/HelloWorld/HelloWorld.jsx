import { Header } from "./Header";
import { Paragraph } from "./Paragraph";

function HelloWorld() {
    const data = {
        text: "hello world",
        title: "hello world",
        subtitle: "hello world"
    };
        return (
        <div>
            <Header {...data}/>
            <Paragraph/>
        </div>
         );
}
export default HelloWorld;





