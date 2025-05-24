import { createRoot } from "react-dom/client";
import Container from "./Container";
import './custom.css';
import Artikel from "./Arikel";
import QnASection from "./QnASection";
import ListProduk from "./ListProduk";

createRoot(document.getElementById("root"))
    .render(
        <div>
            <Container>
                <Artikel/>
                <QnASection/>
                <ListProduk/>
            </Container> 
        </div>
    )