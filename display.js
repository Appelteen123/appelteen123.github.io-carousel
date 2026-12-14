const status = document.querySelector("#display-status");
const eventName = document.querySelector("#event-name");
const openEventButton = document.querySelector("#open-event");
const databaseUrl = window.SYNC_DATABASE_URL.trim().replace(/\/+$/, "");
const eventDetails = window.TURF_EVENTS;
let eventTab = null;
let latestEvent = null;

function showEvent(eventKey) {
  const event = eventDetails[eventKey];
  if (!event) {
    status.textContent = "Onbekend event ontvangen; het Turf-scherm is niet aangepast.";
    return;
  }

  latestEvent = event;
  eventName.textContent = event.name;
  openEventButton.disabled = false;
  status.textContent = "Winst ontvangen. Het Turf-scherm wordt bijgewerkt.";

  if (eventTab && !eventTab.closed) {
    eventTab.location.href = event.turfUrl;
  }
}

openEventButton.addEventListener("click", () => {
  if (!latestEvent) return;
  eventTab = window.open(latestEvent.turfUrl, "_blank");
  if (!eventTab) {
    status.textContent = "Het Turf-tabblad is geblokkeerd. Sta pop-ups toe voor deze site.";
    return;
  }
  status.textContent = `Turf-scherm gestart: ${latestEvent.name}.`;
});

if (!databaseUrl) {
  status.textContent = "Vul de Firebase database-URL in bij sync-config.js om te verbinden.";
} else {
  const stream = new EventSource(`${databaseUrl}/slotmachine/latest.json`);

  stream.addEventListener("put", (event) => {
    try {
      const update = JSON.parse(event.data);
      if (update.path === "/" && update.data) {
        showEvent(update.data.eventKey);
      }
    } catch (error) {
      console.error("De Firebase-update kon niet worden gelezen.", error);
      status.textContent = "De update van Firebase kon niet worden gelezen.";
    }
  });

  stream.addEventListener("patch", (event) => {
    try {
      const update = JSON.parse(event.data);
      if (update.data && update.data.eventKey) {
        showEvent(update.data.eventKey);
      }
    } catch (error) {
      console.error("De Firebase-update kon niet worden gelezen.", error);
      status.textContent = "De update van Firebase kon niet worden gelezen.";
    }
  });

  stream.onerror = () => {
    status.textContent = "Geen verbinding met Firebase. Opnieuw verbinden...";
  };
}
