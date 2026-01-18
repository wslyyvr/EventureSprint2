import PageHeader from "../../components/PageHeader/PageHeader.jsx";
import List from "../../components/List/List.jsx";
import ListItem from "../../components/List/ListItem.jsx";
import EventCard from "../../components/EventCard/EventCard.jsx";
import ContentCard from "../../components/ContentCard/ContentCard.jsx";
import EventList from "../../components/EventList/EventList.jsx";
import "./LandingPage.scss";


const LandingPage = ({ events }) => {
  return (
    <>
 
        <PageHeader className="landingPageHeader" title="Events">
          <List className="eventcard-list">
            {events.map((event) => (
              <ListItem key={event.id} className="eventcard-list__item">
                  <EventCard
                    id={event.id}
                    title={event.title}
                    date={event.date}
                    time={event.time}
                    description={event.description}
                    eventClassName = "landingPage-event" 
                    buttonsClassName = "landingPage-buttons" 
                    firstButton={{
                    label: "Learn more",
                    to: "/learnmore" , 
                    isLink: true,
                    className: "learnButton"
                  }}
                  secondaryButton={{
                    label: "Register now",
                    to: "/signup", 
                    isLink: true,
                    className: "registerButton"
                  }}
                />
              </ListItem>
            ))}
          </List>
        </PageHeader>

      <section className="manage-events-section">
        <div className="content-cards">
          <ContentCard
            iconName="calendar"
            cardTitle="Attending an event?"
            description="Stay organized and in the loop. Check upcoming event registrations and view schedules, updates, and important info. Everything you need to know is all in one place."
            buttonText="View events"
            buttonLink="/eventlistPage"
          />
        </div>
      </section>
  </>
  );
};

export default LandingPage;
