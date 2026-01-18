import EventGraphic from "../../components/EventGraphic/EventGraphic.jsx";
//import LearnButton from "../../components/LearnButton/LearnButton.jsx";
//import RegisterButton from "../../components/RegisterButton/RegisterButton.jsx";
import Button from "../Button/Button.jsx";
import "./EventCard.scss";

const EventCard = ({
  title,
  date, 
  time, 
  description,
  firstButton, 
  secondaryButton, 
  eventClassName = "" ,
  buttonsClassName = "" ,
}) => {
  return(
    <section className={`Event ${ eventClassName}`}>
      <EventGraphic className="EventGraph" date={date} />
      <div className="EventCard_Detail">
        <h3>{title}</h3>
        <p className="eventTime">{time}</p>
        <p className="eventDetail">{description}</p>
        <div className={`Buttons ${buttonsClassName}`}>
          <Button
            isLink={firstButton?.isLink || false}
            to={firstButton?.to || "#"}
            className={firstButton?.className || ""}
          >
            {firstButton?.label || ""}
          </Button>
          <Button
            isLink={secondaryButton?.isLink || false}
            to={secondaryButton?.to || "#"}
            className={secondaryButton?.className || ""}
          >
             {secondaryButton?.label || ""}
          </Button>
        </div>
      </div>
    </section>
  )
}

export default  EventCard;