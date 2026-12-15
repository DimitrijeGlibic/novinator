// Sample posts in Serbian and English. Open a post in English with ?lang=en.
const posts = {
  sr: [
    {
      author: { name: "Novinator", score: 4.8, photo: "logo192.png" },
      title: "Koliko ljudi pročita tekst do kraja?",
      content: [
        {
          title: "15 sekundi",
          text: "Većina posetilaca ostane na stranici kraće od 15 sekundi. Chartbeat je to izmerio na dve milijarde poseta.",
        },
        {
          title: "Petina reči",
          text: "Oni koji ostanu pročitaju otprilike petinu teksta, pokazuju istraživanja Nielsen Norman Grupe.",
        },
        {
          title: "Zato slajdovi",
          text: "Jedna misao po slajdu. Prevucite levo za sledeću, gore za sledeću vest.",
        },
      ],
      theme: {
        background: "#0d4b53",
        titleColor: "#fbc057",
        color: "#fff",
        font: "'Source Sans Pro', sans-serif",
      },
    },
    {
      author: { name: "Novinator", score: 4.6, photo: "logo192.png" },
      title: "Null Island: ovde počinje svaka mapa",
      content: [
        {
          title: "0° i 0°",
          text: "Tu se u Gvinejskom zalivu sreću ekvator i Grinič. Od te tačke se meri ceo svet.",
        },
        {
          title: "Bova",
          text: "Jedini stanovnik je meteorološka bova. Javlja kakvo je vreme i koliko je toplo more.",
        },
        {
          title: "Puno gostiju",
          text: "Kad aplikacija ne zna gde je nešto, pošalje ga na 0, 0. Zato je to jedna od najposećenijih tačaka na mapi.",
        },
      ],
      theme: {
        background: "#0d0d0d",
        color: "#fff",
        titleColor: "#b77de0",
        font: "'Roboto Mono', monospace",
      },
    },
    {
      author: { name: "Novinator", score: 4.7, photo: "logo192.png" },
      title: "Snow Fall: priča koja se skroluje",
      content: [
        {
          title: "2012.",
          text: "New York Times objavljuje priču o lavini u kojoj se slike i video pokreću dok skrolujete.",
        },
        {
          title: "Scrollytelling",
          text: "Taj način pričanja priče dobio je ime: scrollytelling.",
        },
      ],
      theme: {
        background: "#a1734f",
        color: "#fff",
        titleColor: "#edcdb5",
        font: "'Teko', sans-serif",
      },
    },
  ],
  en: [
    {
      author: { name: "Novinator", score: 4.8, photo: "logo192.png" },
      title: "How many people read an article to the end?",
      content: [
        {
          title: "15 seconds",
          text: "Most visitors stay on a page for less than 15 seconds. Chartbeat measured it across two billion visits.",
        },
        {
          title: "A fifth of the words",
          text: "Those who stay read about a fifth of the text, according to Nielsen Norman Group.",
        },
        {
          title: "Hence slides",
          text: "One thought per slide. Swipe left for the next one, up for the next story.",
        },
      ],
      theme: {
        background: "#0d4b53",
        titleColor: "#fbc057",
        color: "#fff",
        font: "'Source Sans Pro', sans-serif",
      },
    },
    {
      author: { name: "Novinator", score: 4.6, photo: "logo192.png" },
      title: "Null Island: where every map begins",
      content: [
        {
          title: "0° and 0°",
          text: "Here, in the Gulf of Guinea, the equator meets Greenwich. The whole world is measured from this point.",
        },
        {
          title: "A buoy",
          text: "Its only resident is a weather buoy. It reports the weather and how warm the sea is.",
        },
        {
          title: "Lots of visitors",
          text: "When an app doesn't know where something is, it sends it to 0, 0. That makes it one of the busiest spots on the map.",
        },
      ],
      theme: {
        background: "#0d0d0d",
        color: "#fff",
        titleColor: "#b77de0",
        font: "'Roboto Mono', monospace",
      },
    },
    {
      author: { name: "Novinator", score: 4.7, photo: "logo192.png" },
      title: "Snow Fall: a story you scroll",
      content: [
        {
          title: "2012",
          text: "The New York Times publishes a story about an avalanche in which pictures and video move as you scroll.",
        },
        {
          title: "Scrollytelling",
          text: "That way of telling a story got a name: scrollytelling.",
        },
      ],
      theme: {
        background: "#a1734f",
        color: "#fff",
        titleColor: "#edcdb5",
        font: "'Teko', sans-serif",
      },
    },
  ],
};

const lang = new URLSearchParams(window.location.search).get("lang") === "en" ? "en" : "sr";

export const data = posts[lang];
