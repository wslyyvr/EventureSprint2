import EventGraphic from "../../components/EventGraphic/EventGraphic.jsx";
//import LearnButton from "../../components/LearnButton/LearnButton.jsx";
//import RegisterButton from "../../components/RegisterButton/RegisterButton.jsx";
import Button from "../Button/Button.jsx";
import "./EventCard.scss";

const EventCard = ({title, date, time, description})=>{
  return(
    <section className="Event">
        <EventGraphic className="EventGraph"  date={date}/>
        <div className="EventCard_Detail">
          <h3>{title}</h3>
          <p className="eventTime">{time}</p>
          <p className="eventDetail">{description}</p>
          <div className="Buttons">
            <Button isLink={true} to="/learnmore"  className="learnButton">
            Learn more
            </Button>
            <Button isLink={true} to="/signup" className="registerButton">
            Register now
            </Button>
          </div>
        </div>
    </section>
  )
}

export default  EventCard;