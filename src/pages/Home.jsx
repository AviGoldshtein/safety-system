import LayoutMain from "../layouts/LayoutMain"
import EventFormNew from "../components/EventFormNew/EventFormNew"

export default function Home(){
    return(
        <div>
            <LayoutMain>
                <EventFormNew />
            </LayoutMain>
        </div>
    )
}